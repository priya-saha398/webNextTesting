# @repo/fonts

Shared Telenor font package for all workspace apps.

## Usage

Import the font object from the package:

```ts
import { telenor } from "@repo/fonts";
```

Then apply the CSS variable in your app layout:

```tsx
<body className={`${telenor.variable} font-sans`}>
```

## Included files

- `Telenor.woff2`
- `Telenor-Light.woff2`
- `Telenor-Medium.woff2`
- `Telenor-Bold.woff2`
- `Telenor-Italic.woff2`
- `Telenor-LightItalic.woff2`
- `Telenor-MediumItalic.woff2`
- `Telenor-BoldItalic.woff2`

The `apps/web/fonts` folder can keep a small re-export wrapper, while the binary font files live only here.

