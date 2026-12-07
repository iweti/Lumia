import { ViewTransition, type ReactNode } from "react";
import { ScrollReveals } from "@/components/scroll-reveals";

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <>
      <ScrollReveals />
      <ViewTransition default="none" enter="route-fade" exit="route-fade">
        {children}
      </ViewTransition>
    </>
  );
}
