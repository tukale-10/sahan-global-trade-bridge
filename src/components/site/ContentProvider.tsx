import { createContext, useContext, type ReactNode } from "react";
import type { ContentData } from "@/lib/content-model";
const Context = createContext<ContentData | null>(null);
export function ContentProvider({ data, children }: { data: ContentData; children: ReactNode }) {
  return <Context.Provider value={data}>{children}</Context.Provider>;
}
export function useSiteContent() {
  const data = useContext(Context);
  if (!data) throw new Error("Content provider required");
  return data;
}
