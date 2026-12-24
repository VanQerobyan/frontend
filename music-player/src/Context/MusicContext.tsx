import React from "react";
import type { MusicContextType } from "./Types";

export const MusicContext = React.createContext<MusicContextType | null>(null);
