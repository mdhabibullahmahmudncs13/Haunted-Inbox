import React from "react";
import { Audio, Composition, Sequence, staticFile } from "remotion";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Solution } from "./scenes/Scene2Solution";
import { Scene3LiveDemo } from "./scenes/Scene3LiveDemo";
import { Scene4Architecture } from "./scenes/Scene4Architecture";
import { Scene5Impact } from "./scenes/Scene5Impact";
import { Scene6Roadmap } from "./scenes/Scene6Roadmap";
import { Scene7Closing } from "./scenes/Scene7Closing";

const FPS = 30;
// Total 2:55 = 175 seconds = 5250 frames matching exact script timestamps
const TOTAL_FRAMES = 175 * FPS;

export const HauntedInboxDemo: React.FC = () => {
  return (
    <>
      {/* Subtle seamless dark ambient drone underneath (10s loop) */}
      <Audio src={staticFile("sfx/pad.wav")} volume={0.18} loop />

      {/* 0:00–0:12 (0..360) */}
      <Sequence from={0} durationInFrames={360}>
        <Scene1Hook />
      </Sequence>

      {/* 0:12–0:32 (360..960) */}
      <Sequence from={360} durationInFrames={600}>
        <Scene2Solution />
      </Sequence>

      {/* 0:32–1:35 (960..2850) */}
      <Sequence from={960} durationInFrames={1890}>
        <Scene3LiveDemo />
      </Sequence>

      {/* 1:35–2:10 (2850..3900) */}
      <Sequence from={2850} durationInFrames={1050}>
        <Scene4Architecture />
      </Sequence>

      {/* 2:10–2:30 (3900..4500) */}
      <Sequence from={3900} durationInFrames={600}>
        <Scene5Impact />
      </Sequence>

      {/* 2:30–2:45 (4500..4950) */}
      <Sequence from={4500} durationInFrames={450}>
        <Scene6Roadmap />
      </Sequence>

      {/* 2:45–2:55 (4950..5250) */}
      <Sequence from={4950} durationInFrames={300}>
        <Scene7Closing />
      </Sequence>
    </>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="HauntedInboxDemo"
      component={HauntedInboxDemo}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
