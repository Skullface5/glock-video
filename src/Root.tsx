import React from "react";
import { Composition } from "remotion";
import { GlockVideo } from "./videos/glock/Video";
import GLOCK_CH from "./videos/glock/chapters.json";
const GDUR = (GLOCK_CH as unknown as { duration: number }).duration;
export const Root: React.FC = () => <>
  <Composition id="Glock" component={GlockVideo} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(GDUR * 30)} />
</>;