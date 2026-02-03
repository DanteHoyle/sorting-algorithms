import { $e } from "../util/dom";

import SortAnimatedBars from "./sortAnimatedBars";

const FRAME_INTERVAL = 100;

export const newPlaybackControls = (animations: SortAnimatedBars[] = []) => {
  const nextFrame = () =>
    animations.forEach((anim) => {
      if (!anim.isDone()) anim.next();
    });

  const previousFrame = () => {
    animations.forEach((anim) => {
      if (!anim.isAtBeginning()) anim.previous();
    });
  };

  const resetAll = () => animations.forEach((anim) => anim.reset());

  let lastTime = 0;

  let requestId = 0;

  const onAnimationFrame = (currentTime: number) => {
    const allDone = animations.every((anim) => anim.isDone());
    if (allDone) pauseAnimation();

    if (currentTime - lastTime >= FRAME_INTERVAL) {
      lastTime = currentTime;
      animations.forEach((anim) => {
        if (!anim.isDone()) anim.next();
      });
    }

    requestId = requestAnimationFrame(onAnimationFrame);
  };

  const playAnimation = () => {
    requestId = requestAnimationFrame(onAnimationFrame);
  };

  const pauseAnimation = () => {
    cancelAnimationFrame(requestId);
  };

  return $e("div", { className: "playback-controls" }, [
    $e("button", { textContent: "Previous", onclick: () => previousFrame() }),
    $e("button", { textContent: "Next", onclick: () => nextFrame() }),
    $e("button", { textContent: "Reset", onclick: () => resetAll() }),
    $e("button", { textContent: "Play", onclick: () => playAnimation() }),
    $e("button", { textContent: "Stop", onclick: () => pauseAnimation() }),
  ]);
};
