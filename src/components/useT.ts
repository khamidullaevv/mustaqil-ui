"use client";

import { useMessages } from "next-intl";

export function useT() {
  const messages = useMessages() as Record<string, unknown>;
  return (key: string, values: Record<string, string | number> = {}) => {
    let obj: Record<string, unknown> | null = messages;
    for (const part of String(key).split(".")) {
      if (obj == null) return key;
      obj = obj[part] as Record<string, unknown> | null;
    }
    let text: string = obj == null ? key : String(obj);
    for (const [k, v] of Object.entries(values)) {
      text = text.replace(new RegExp(`{{${k}}}`, "g"), String(v));
    }
    return text;
  };
}
