"use client";

import { useSyncExternalStore } from "react";
import { Scene, type SceneStrings } from "./Scene";

const noopSubscribe = () => () => {};
const motionOff = () => !document.documentElement.classList.contains("motion-ok");

/**
 * The reduced-motion version of the story: six static frames. Rendered on the client and only when
 * html.motion-ok is absent, so visitors who get the animated story do not download, parse and hydrate
 * six extra copies of the scene (~740 elements). Visitors without JavaScript get the text version
 * from the <noscript> in Story.tsx.
 */
export function StoryStills({ scene, steps }: { scene: SceneStrings; steps: { title: string; text: string }[] }) {
  const show = useSyncExternalStore(noopSubscribe, motionOff, () => false);
  if (!show) return null;
  return (
    <ol>
      {steps.map((s, i) => (
        <li key={s.title} className="still">
          <div>
            <p className="still-label">0{i + 1} / 06</p>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </div>
          <div className="still-stage">
            <Scene s={scene} state={i + 1} />
          </div>
        </li>
      ))}
    </ol>
  );
}
