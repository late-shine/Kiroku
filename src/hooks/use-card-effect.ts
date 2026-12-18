import { useEffect, useRef, useState } from "react";
import type { EffectId } from "@/lib/friend-decorations";
import {
  cardEffectRun,
  CARD_EFFECT_DURATION,
  type CardEffectRun,
  type CardEffectPhase,
} from "@/lib/card-motion";
import { useMotionPreference } from "./use-motion-preference";

/** Finite entrance runs once per claim; living ambient motion stays paused while hidden/off-screen. */
export function useCardEffect(
  effect: EffectId,
  requestedRun: CardEffectRun | null | undefined,
  active: boolean,
) {
  const root = useRef<HTMLElement>(null);
  const [entryRun] = useState(() => cardEffectRun(effect));
  const run = requestedRun === undefined ? entryRun : requestedRun;
  const preference = useMotionPreference();
  const [ambientPaused, setAmbientPaused] = useState(true);
  const [playback, setPlayback] = useState<{
    run: CardEffectRun;
    effect: EffectId;
    phase: CardEffectPhase;
  } | null>(null);

  useEffect(() => {
    const element = root.current;
    if (!element || !run || preference === null) return;
    if (!active || !preference) {
      setAmbientPaused(true);
      setPlayback({ run, effect, phase: "settled" });
      return;
    }

    let timer: ReturnType<typeof setTimeout> | undefined;
    let observer: IntersectionObserver | undefined;
    let disposed = false;
    let visible = false;
    let started = false;

    const syncVisibility = () => {
      const shown = visible && document.visibilityState === "visible";
      if (!disposed) setAmbientPaused(!shown);
      return shown;
    };

    const settle = () => {
      if (timer) clearTimeout(timer);
      timer = undefined;
      if (!disposed) setPlayback({ run, effect, phase: "settled" });
    };

    const consider = () => {
      if (disposed) return;
      const shown = syncVisibility();
      if (!active || !shown) {
        if (started) settle();
        return;
      }
      if (started || run.wasPlayed()) return;
      if (!run.claim()) {
        settle();
        return;
      }
      if (effect === "none" || effect !== run.effect) {
        settle();
        return;
      }
      started = true;
      setPlayback({ run, effect, phase: "running" });
      timer = setTimeout(settle, CARD_EFFECT_DURATION[effect]);
    };

    if (run.wasPlayed() || effect !== run.effect || effect === "none") {
      run.claim();
      settle();
    }

    try {
      observer = new IntersectionObserver(
        ([entry]) => {
          visible = Boolean(entry?.isIntersecting && entry.intersectionRatio > 0);
          consider();
        },
        { threshold: [0, 0.01] },
      );
      observer.observe(element);
      document.addEventListener("visibilitychange", consider);
    } catch {
      // Missing visibility support falls back to static rendering rather than unbounded animation.
      run.claim();
      setAmbientPaused(true);
      settle();
    }

    return () => {
      disposed = true;
      if (timer) clearTimeout(timer);
      observer?.disconnect();
      document.removeEventListener("visibilitychange", consider);
    };
  }, [effect, run, active, preference]);

  const motionAllowed = active && preference === true;
  const phase: CardEffectPhase =
    motionAllowed && playback !== null && playback.run === run && playback.effect === effect
      ? playback.phase
      : "static";

  return {
    root,
    phase,
    token: run?.token ?? 0,
    motionAllowed,
    ambientPaused: !motionAllowed || ambientPaused,
  };
}
