"use client";

import { Toaster as Sonner, toast } from "sonner";

export function Toaster(props?: React.ComponentProps<typeof Sonner>) {
  return <Sonner richColors {...props} />;
}

export function useAppToast() {
  return toast;
}
