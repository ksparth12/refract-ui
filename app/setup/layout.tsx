import type { ReactNode } from "react";
import { GlassProvider } from "refract-ui";

// Put this once around your app. The glass bends the picture behind it.
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <GlassProvider backdrop="/photo.jpg" className="h-dvh">
      {children}
    </GlassProvider>
  );
}
