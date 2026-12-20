---
name: nui-propy-components
description: Build complete NitroUI screens fast with themed components (Screen, Header, Button, Input, OtpInput, Checkbox, Switch, FilterTabs, Card, Avatar, Modal, Dialog, BottomSheet, Toast, Tabs, BottomTabBar, EmptyState). Use when a project depends on nui-propy-components or needs standard app UI in NitroUI.
---

# nui-propy-components: agent guide

## Setup (once, at the root)

```tsx
<PropyThemeProvider theme={{ primary: '#6366F1' }} dark="auto">
  <ToastProvider>{app}</ToastProvider>
</PropyThemeProvider>
```

## Rules

- **Inputs are UNCONTROLLED.** Never pass `value`. Use `defaultValue` + `onChangeText`. To restrict input, use `filter={v => v.replace(/\D/g,'')}` and `maxLength`. To set text programmatically, use `inputRef.current.setText()`.
- **Modal, Dialog and BottomSheet are absolute overlays, not native.** Render them as siblings after the `Screen`, inside a full-screen parent. Don't render them inside a ScrollBox.
- **Selection controls are controlled:** `Checkbox`, `Switch`, `Radio`, `RadioGroup`, `FilterTabs` and `OptionSelect` need `value`/`checked` and `onChange`.
- `Button` needs `title` (a string). Use `left` and `right` for icons. Its props are `variant`, `size`, `tone`, `loading`, `fullWidth` and `disabled`.
- `toast.success('Saved')`, `toast.error(msg, title)`, `toast.info(...)` and `toast.warning(...)` work anywhere under `ToastProvider`.
- `Screen` already handles the safe area, scrolling, keyboard inset and padding. Don't wrap it in `SafeBox` or `ScrollBox`.
- NitroUI `TextInput` has **no secure or password entry yet**. Prefer OTP or email-link sign-in, and don't fake masking.
- Use theme colours with `usePropyTheme()`. Don't hard-code the brand colour.

## Value cheat-sheet

| Prop | Values |
|---|---|
| Button `variant` | `solid` `soft` `outline` `ghost` `link` |
| Button `size` | `sm` `md` `lg` |
| `tone` | `primary` `danger` `success` `warning` `info` `muted` |
| Card `variant` | `elevated` `outlined` `filled` |
| FilterTabs `variant` | `pill` `segmented` `underline` |
| Modal `position` | `center` `bottom` `top` |
| StatusChip `status` | `active` `pending` `completed` `cancelled` `failed` `draft` |
| Avatar `size` | `xs` `sm` `md` `lg` `xl` or a number |
| Title `level` | `h1` `h2` `h3` `h4` `subtitle` `caption` |

## Screen template

```tsx
function Login() {
  const [busy, setBusy] = useState(false);
  let email = '';
  return (
    <>
      <Screen header={<Header title="Sign in" />}>
        <Title level="h2">Welcome back</Title>
        <Input label="Email" placeholder="you@mail.com" onChangeText={v => (email = v)} />
        <Button title="Sign in" loading={busy} fullWidth onPress={() => submit(email)} />
        <Divider label="or" />
        <Button title="Create account" variant="outline" fullWidth onPress={goSignup} />
      </Screen>
      <LoadingOverlay visible={busy} label="Signing in…" />
    </>
  );
}
```

Related: `nui-propy-wind` (utility props), `nui-propy-motion` (animation), `nui-propy-icons` (icons). Official NitroUI docs: https://nitro-ui.com/docs
