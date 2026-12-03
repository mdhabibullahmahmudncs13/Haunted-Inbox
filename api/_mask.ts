const URL_RE =
  /(?:https?:\/\/|www\.)[^\s<>"')\]}]+|\b(?:[a-z0-9-]+\.)+(?:com|net|org|xyz|top|click|tk|ml|ga|cf|gq|ly|bd|info|site|online)(?:\/[^\s<>"')\]}]*)?/gi;
const PHONE_RE =
  /(?:\+?\d{1,3}[\s-]?)?(?:01[3-9]\d{2}[\s-]?\d{6}|\d{3}[\s-]?\d{3}[\s-]?\d{4}|[০-৯]{3,5}[\s-]?[০-৯]{6,8})/g;
const CODE_RE = /\b(?:\d{4,8}|[০-৯]{4,8})\b/g;

/**
 * Redacts links, phone numbers, and numeric OTP/PIN-length codes
 * before optional sharing or external AI calls.
 */
export function maskMessage(text: string): string {
  return text
    .replace(URL_RE, "[REDACTED_LINK]")
    .replace(PHONE_RE, "[REDACTED_PHONE]")
    .replace(CODE_RE, "[REDACTED_CODE]");
}
