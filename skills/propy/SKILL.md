---
name: propy
description: Entry point for the propy UI library family for React Native (rn-propy-*) and NitroUI (nui-propy-*). Use when building mobile UI with any propy package, when choosing between them, or when a project's package.json contains rn-propy-* or nui-propy-*. Routes to the right package skill.
---

# propy: pick the right package

propy is a set of utility-prop UI libraries. They share one token system (Tailwind-style colours, spacing, radius, typography), so code and habits carry between React Native and NitroUI.

## 1. Detect the platform

Check `package.json`:

| Dependency present | Platform | Use |
|---|---|---|
| `react-native` | React Native | `rn-propy-*` |
| `nitro-ui-renderer` | NitroUI | `nui-propy-*` |

**Never mix the two families in one app.** NitroUI has no `react-native`, so rn-propy packages crash there, and nui-propy packages don't work in React Native.

## 2. Pick the package

| Need | React Native | NitroUI |
|---|---|---|
| Utility props on views (`p`, `bg`, `rounded`, `flexRow`…) | `rn-propy-wind` | `nui-propy-wind` |
| Animations | `rn-propy-motion` (Reanimated) | `nui-propy-motion` (native, no Reanimated) |
| Ready-made components (Button, Input, Modal, Toast…) | `rn-propy-components` | `nui-propy-components` |
| Icons | `rn-propy-icons` (react-native-svg) | `nui-propy-icons` (bundled SVG + SF/Material Symbols) |
| GSAP-style timelines | `rn-propy-gsap` | use `nui-propy-motion` `sequence()` |

Then read that package's skill: `skills/<package>/SKILL.md` here, or `node_modules/<package>/SKILL.md` in a project.

## 3. Shared token rules (both families)

- **Spacing:** the string `"4"` is a token (4 × 4 = 16 px). The number `4` is 4 px. `"4px"` is 4 px. `"50%"` is a percentage. **Default to string tokens.**
  Scale: `0 0.5 1 1.5 2 2.5 3 3.5 4 5 6 7 8 9 10 11 12 14 16 20 24 28 32 36 40 44 48 52 56 60 64`.
- **Colours:** `palette.shade`, for example `blue.500`. Palettes are slate, gray, zinc, red, orange, amber, yellow, lime, green, emerald, teal, cyan, sky, blue, indigo, violet, purple, fuchsia, pink and rose; shades are 50–950. You can also use `white`, `black`, `transparent` or any CSS colour.
- **Radius:** `none sm base md lg xl 2xl 3xl full`.
- **Font size:** `xs sm base md lg xl 2xl 3xl 4xl 5xl 6xl 7xl`.
- **Shadow:** `none sm md lg xl 2xl`.
- **Layout flags:** `flex1 flexRow itemsCenter justifyBetween selfStart absolute inset="0"` and so on.
- Every prop autocompletes. When unsure of a value, trust the TypeScript types.

## 4. Typical install

```bash
# React Native
npm i rn-propy-wind rn-propy-components rn-propy-icons react-native-svg
npm i rn-propy-motion react-native-reanimated react-native-gesture-handler   # only if animating

# NitroUI
bun add nui-propy-wind nui-propy-motion nui-propy-components nui-propy-icons
```

## 5. Differences that cause bugs

| | React Native (rn-) | NitroUI (nui-) |
|---|---|---|
| Text inputs | controlled (`value`) | **uncontrolled** (`defaultValue`, `onChangeText`) |
| Modal | native | absolute overlay, rendered as the last child |
| Text children | can nest | strings only |
| Durations (motion) | ms | **seconds** |
| SVG | runtime (react-native-svg) | bundled files only (`npx nui-propy-icons add`) |
| zIndex, per-side borders | yes | no |

Docs: NitroUI https://nitro-ui.com/docs · React Native https://reactnative.dev
