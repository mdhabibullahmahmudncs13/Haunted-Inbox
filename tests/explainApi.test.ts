import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import handler, { _resetRateLimitForTests } from "../api/explain";

function createMockRes() {
  let statusCode = 200;
  let body: unknown = null;
  const headers: Record<string, string> = {};

  const res = {
    setHeader(name: string, value: string) {
      headers[name] = value;
    },
    status(code: number) {
      statusCode = code;
      return res;
    },
    json(payload: unknown) {
      body = payload;
    },
  };

  return {
    res,
    get statusCode() {
      return statusCode;
    },
    get body() {
      return body;
    },
    headers,
  };
}

const nodeEnv = (
  globalThis as unknown as { process: { env: Record<string, string | undefined> } }
).process.env;

describe("POST /api/explain", () => {
  const originalEnv = { ...nodeEnv };
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    _resetRateLimitForTests();
    delete nodeEnv.OPENROUTER_API_KEY;
    delete nodeEnv.OPENROUTER_MODEL;
    delete nodeEnv.OPENROUTER_SITE_URL;
    delete nodeEnv.GEMINI_API_KEY;
    delete nodeEnv.OPENAI_API_KEY;
    delete nodeEnv.AI_BASE_URL;
    delete nodeEnv.AI_MODEL;
  });

  afterEach(() => {
    for (const key of Object.keys(nodeEnv)) {
      if (!(key in originalEnv)) {
        delete nodeEnv[key];
      }
    }
    Object.assign(nodeEnv, originalEnv);
    globalThis.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  it("rejects non-POST methods with 405", async () => {
    const mock = createMockRes();
    await handler({ method: "GET" }, mock.res);
    expect(mock.statusCode).toBe(405);
    expect(mock.headers["Cache-Control"]).toBe("no-store");
  });

  it("validates payload size and flagTypes with 400", async () => {
    const mockEmpty = createMockRes();
    await handler(
      { method: "POST", body: { maskedText: "   ", flagTypes: [] } },
      mockEmpty.res
    );
    expect(mockEmpty.statusCode).toBe(400);

    const mockBadFlag = createMockRes();
    await handler(
      {
        method: "POST",
        body: { maskedText: "hello", flagTypes: ["unknown_flag"] },
      },
      mockBadFlag.res
    );
    expect(mockBadFlag.statusCode).toBe(400);

    const mockTooLong = createMockRes();
    await handler(
      {
        method: "POST",
        body: { maskedText: "a".repeat(1501), flagTypes: [] },
      },
      mockTooLong.res
    );
    expect(mockTooLong.statusCode).toBe(400);
  });

  it("returns 503 gracefully when no AI key is configured", async () => {
    const mock = createMockRes();
    await handler(
      {
        method: "POST",
        body: { maskedText: "Verify [REDACTED_LINK]", flagTypes: ["suspicious_link"] },
      },
      mock.res
    );
    expect(mock.statusCode).toBe(503);
  });

  it("calls OpenRouter with masked text and custom headers when OPENROUTER_API_KEY is set", async () => {
    nodeEnv.OPENROUTER_API_KEY = "sk-or-v1-test";
    nodeEnv.OPENROUTER_MODEL = "google/gemini-2.0-flash-001";
    nodeEnv.OPENROUTER_SITE_URL = "https://haunted-inbox.example.com";

    let capturedUrl = "";
    let capturedHeaders: Record<string, string> = {};
    let capturedBody = "";

    globalThis.fetch = vi.fn(async (url, init) => {
      capturedUrl = String(url);
      capturedHeaders = (init?.headers ?? {}) as Record<string, string>;
      capturedBody = String(init?.body ?? "");
      return new Response(
        JSON.stringify({
          choices: [
            {
              message: {
                content: "This alert uses urgency and a suspicious link to steal credentials.",
              },
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }) as typeof fetch;

    const mock = createMockRes();
    await handler(
      {
        method: "POST",
        body: {
          maskedText: "Send OTP 918273 to 01700000000 at https://fake.xyz",
          flagTypes: ["credential_request", "suspicious_link"],
        },
      },
      mock.res
    );

    expect(mock.statusCode).toBe(200);
    expect(mock.body).toEqual({
      explanation: "This alert uses urgency and a suspicious link to steal credentials.",
    });
    expect(capturedUrl).toBe("https://openrouter.ai/api/v1/chat/completions");
    expect(capturedHeaders.Authorization).toBe("Bearer sk-or-v1-test");
    expect(capturedHeaders["X-Title"]).toBe("Haunted Inbox");
    expect(capturedHeaders["HTTP-Referer"]).toBe("https://haunted-inbox.example.com");
    expect(capturedBody).toContain('"model":"google/gemini-2.0-flash-001"');
    expect(capturedBody).not.toContain("918273");
    expect(capturedBody).not.toContain("01700000000");
    expect(capturedBody).not.toContain("https://fake.xyz");
  });

  it("re-masks raw sensitive tokens before calling Gemini and returns explanation", async () => {
    nodeEnv.GEMINI_API_KEY = "test-key";
    let sentPrompt = "";

    globalThis.fetch = vi.fn(async (_url, init) => {
      sentPrompt = String(init?.body ?? "");
      return new Response(
        JSON.stringify({
          candidates: [
            {
              content: {
                parts: [{ text: "This message tries to steal your PIN using urgency." }],
              },
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }) as typeof fetch;

    const mock = createMockRes();
    await handler(
      {
        method: "POST",
        body: {
          maskedText: "Call 01700000000 or visit https://fake-example.xyz with code 482910",
          flagTypes: ["suspicious_link", "credential_request"],
        },
      },
      mock.res
    );

    expect(mock.statusCode).toBe(200);
    expect(mock.body).toEqual({
      explanation: "This message tries to steal your PIN using urgency.",
    });
    expect(sentPrompt).not.toContain("01700000000");
    expect(sentPrompt).not.toContain("https://fake-example.xyz");
    expect(sentPrompt).not.toContain("482910");
    expect(sentPrompt).toContain("[REDACTED_PHONE]");
    expect(sentPrompt).toContain("[REDACTED_LINK]");
    expect(sentPrompt).toContain("[REDACTED_CODE]");
  });

  it("returns 502 cleanly when upstream provider fails", async () => {
    nodeEnv.OPENAI_API_KEY = "test-openai-key";
    globalThis.fetch = vi.fn(async () => new Response("error", { status: 500 })) as typeof fetch;

    const mock = createMockRes();
    await handler(
      {
        method: "POST",
        body: {
          maskedText: "Account will be blocked today",
          flagTypes: ["urgency_threat"],
        },
      },
      mock.res
    );

    expect(mock.statusCode).toBe(502);
  });

  it("enforces per-IP rate limiting with 429", async () => {
    for (let i = 0; i < 10; i++) {
      const m = createMockRes();
      await handler(
        {
          method: "POST",
          headers: { "x-forwarded-for": "203.0.113.10" },
          body: { maskedText: "hello", flagTypes: [] },
        },
        m.res
      );
      expect(m.statusCode).toBe(503);
    }

    const limited = createMockRes();
    await handler(
      {
        method: "POST",
        headers: { "x-forwarded-for": "203.0.113.10" },
        body: { maskedText: "hello", flagTypes: [] },
      },
      limited.res
    );
    expect(limited.statusCode).toBe(429);
  });
});
