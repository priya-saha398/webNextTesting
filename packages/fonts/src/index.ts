import localFont from "next/font/local";

const telenor = localFont({
  src: [
    {
      path: "./Telenor.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./Telenor-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "./Telenor-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./Telenor-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./Telenor-Italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "./Telenor-LightItalic.woff2",
      weight: "300",
      style: "italic",
    },
    {
      path: "./Telenor-MediumItalic.woff2",
      weight: "500",
      style: "italic",
    },
    {
      path: "./Telenor-BoldItalic.woff2",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-telenor",
  display: "swap",
});

export { telenor };
export default telenor;
