"use client"

import { GameProvider } from "@/contexts/gameContext"

export function Providers({ children }: { children: React.ReactNode }) {
  return <GameProvider>{children}</GameProvider>
}
