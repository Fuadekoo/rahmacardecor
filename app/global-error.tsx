"use client";

import { ErrorMessage } from "@/components/error-message";
import "./globals.css";

export default function GlobalError(props: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body>
        <title>Something went wrong | Rahma Car Decor</title>
        <ErrorMessage {...props} />
      </body>
    </html>
  );
}
