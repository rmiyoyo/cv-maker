import { Font } from "@react-pdf/renderer";
import interBold from "@fontsource/inter/files/inter-latin-700-normal.woff?url";
import interRegular from "@fontsource/inter/files/inter-latin-400-normal.woff?url";
import merriweatherBold from "@fontsource/merriweather/files/merriweather-latin-700-normal.woff?url";
import merriweatherRegular from "@fontsource/merriweather/files/merriweather-latin-400-normal.woff?url";

Font.register({
  family: "Inter",
  fonts: [
    { src: interRegular, fontWeight: "normal" },
    { src: interBold, fontWeight: "bold" },
  ],
});

Font.register({
  family: "Merriweather",
  fonts: [
    { src: merriweatherRegular, fontWeight: "normal" },
    { src: merriweatherBold, fontWeight: "bold" },
  ],
});
