---
name: rn-propy-wind
description: Style React Native views with Tailwind-style utility props (p, m, bg, rounded, shadow, flexRow, itemsCenter, fontSize...) on Box/Row/Col/Text/Pressable/ScrollBox/SafeBox/Img/GradientButton/BlurBox. Use when a React Native project depends on rn-propy-wind or wants utility-prop styling without StyleSheet.
---

# rn-propy-wind: agent guide

Import from `rn-propy-wind`. It needs no Reanimated (animation lives in `rn-propy-motion`).

## Values: read this first

| Write | Result |
|---|---|
| `p="4"` | Spacing **token**: 4 × 4 = **16 px** (default choice) |
| `p={4}` | Raw number: **4 px** |
| `p="4px"` | Raw: **4 px** |
| `w="50%"`, `w="auto"` | Passed through |
| `bg="blue.500"` | Palette token. Palettes are slate, gray, zinc, red, orange, amber, yellow, lime, green, emerald, teal, cyan, sky, blue, indigo, violet, purple, fuchsia, pink and rose, each with shades 50–950; plus `white`, `black` and `transparent`. |
| `bg="#0ea5e9"` | Any colour string |
| `rounded="xl"` | Radius: `none sm base md lg xl 2xl 3xl full`. Numbers 1–6 are tokens, other numbers are px, and `"10px"` is raw. |
| `fontSize="lg"` | `xs sm base md lg xl 2xl … 7xl` (sets lineHeight too) |
| `shadow="md"` | `none sm md lg xl 2xl` (iOS shadow + Android elevation) |

## Components

`Box` (View), `Row`, `Col`/`Stack`, `Text`, `Pressable`, `ScrollBox`, `SafeBox`, `Img`, `TouchableBox`, `HighlightBox`, `GradientButton` (react-native-linear-gradient), `BlurBox` (@react-native-community/blur).

The `style` prop still works and is merged last.

## Props

- Flex: `flex1` `flexRow` `flexCol` `flexWrap` `flexGrow` `flexShrink`
- Justify: `justifyStart|End|Center|Between|Around|Evenly`
- Align: `itemsStart|End|Center|Stretch|Baseline`, `selfStart|End|Center|Stretch|Auto`
- Position: `absolute` `relative` `top` `bottom` `left` `right` `inset` `z` `overflow` `hidden`
- Spacing: `p px py pt pb pl pr m mx my mt mb ml mr gap gapX gapY`
- Size: `w h size minW minH maxW maxH`
- Colour: `bg` `color` `borderColor` `opacity`
- Border: `border borderTop borderBottom borderLeft borderRight`
- Radius: `rounded roundedT roundedB roundedL roundedR roundedTL roundedTR roundedBL roundedBR`
- Typography: `fontSize fontWeight lineHeight letterSpacing fontFamily textLeft textCenter textRight italic bold semibold medium uppercase lowercase capitalize underline strikethrough`

## Pattern

```tsx
<SafeBox flex1 bg="white">
  <ScrollBox contentContainerStyle={{ padding: 16 }}>
    <Row itemsCenter justifyBetween mb="4">
      <Text fontSize="2xl" bold color="slate.900">Orders</Text>
      <Pressable onPress={add} px="3" py="2" rounded="full" bg="orange.500"><Text color="white" semibold>New</Text></Pressable>
    </Row>
    <Col gap="3" p="4" rounded="xl" bg="slate.50" border={1} borderColor="slate.200">…</Col>
  </ScrollBox>
</SafeBox>
```

For third-party components, `resolveStyle(props)` returns a plain RN style and `resolveColor('blue.500')` returns a hex string.
