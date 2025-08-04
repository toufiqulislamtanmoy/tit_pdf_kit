# tit_pdf_kit

A zero-dependency JSX-style PDF structure builder with Tailwind-like utility support.

```tsx
import { Document, Page, Text } from "tit_pdf_kit";

const pdf = (
  <Document>
    <Page>
      <Text className="text-xl font-bold text-red-500">Hello World!</Text>
    </Page>
  </Document>
);
