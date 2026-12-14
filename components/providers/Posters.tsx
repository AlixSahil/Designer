"use client";

import { createContext, useContext, type ReactNode } from "react";

/** Thumbnails looked up at build time (e.g. Vimeo), keyed by video id. */
const PostersContext = createContext<Record<string, string>>({});
export const useBuildPosters = () => useContext(PostersContext);

export function PostersProvider({ posters, children }: { posters: Record<string, string>; children: ReactNode }) {
  return <PostersContext.Provider value={posters}>{children}</PostersContext.Provider>;
}
