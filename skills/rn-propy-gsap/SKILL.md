---
name: rn-propy-gsap
description: GSAP-style imperative timelines for React Native running in a native module (Android Choreographer / iOS CADisplayLink): gsap.to/from/fromTo, timelines with position parameters, staggers, eases, repeat/yoyo. Use when a React Native project depends on rn-propy-gsap or needs choreographed multi-step animations.
---

# rn-propy-gsap: agent guide

This is a native module, so it needs a native rebuild after install. It does nothing on web and in tests.

```tsx
const logo = useRef(null), title = useRef(null);
useEffect(() => {
  const tl = gsap.timeline()
    .from(logo, { scale: 0, rotation: -90, ease: 'back.out', duration: 0.7 })
    .from(title, { y: 20, opacity: 0 }, '-=0.3');
  return () => { tl.kill(); };                 // ALWAYS kill on unmount
}, []);
<View ref={logo} collapsable={false} />          // collapsable={false} is REQUIRED on Android
```

## Rules

- `duration` and `delay` are in **seconds**.
- **Props:** `x`, `y` (dp), `scale`, `scaleX`, `scaleY`, `rotation`, `rotationX`, `rotationY` (degrees) and `opacity`.
- **Eases:** `none`/`linear`, `power1`–`power4`, `sine`, `expo`, `circ`, `back`, `elastic` and `bounce`, each with `.in`, `.out` or `.inOut`.
- **Position parameter:** `">"`, `"<"`, `1.5`, `"+=0.5"`, `"-=0.2"`, `"<+=0.2"`.
- **Stagger:** `stagger: 0.08` or `{ each, from: 'start' | 'end' | 'center' }`, with an array of targets.
- Add every tween **synchronously**, before the timeline auto-starts on the next tick, or use `paused: true` and call `play()`.
- Values are written natively, so React styles for `transform`/`opacity` on the same view override them on re-render.
