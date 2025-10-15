"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useGame } from "@/contexts/gameContext"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function NamesPage() {
  const router = useRouter()
  const { state, setPlayerName, assignRoles, setGamePhase } = useGame()
  const [names, setNames] = useState<{ [key: number]: string }>({})

  useEffect(() => {
    // 既存のプレイヤー名で初期化
    const initialNames: { [key: number]: string } = {}
    state.players.forEach((player) => {
      initialNames[player.id] = player.name
    })
    setNames(initialNames)
  }, [state.players])

  const handleNameChange = (playerId: number, name: string) => {
    setNames((prev) => ({
      ...prev,
      [playerId]: name,
    }))
  }

  const handleStart = () => {
    // すべてのプレイヤー名を保存
    Object.entries(names).forEach(([id, name]) => {
      if (name.trim()) {
        setPlayerName(Number(id), name.trim())
      }
    })

    // 役職を割り当て
    assignRoles()
    setGamePhase("roles")
    router.push("/roles")
  }

  const handleSkip = () => {
    // デフォルト名のまま進む
    assignRoles()
    setGamePhase("roles")
    router.push("/roles")
  }

  if (state.players.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card>
          <CardContent className="pt-6">
            <p>エラー: プレイヤー情報が見つかりません</p>
            <Button onClick={() => router.push("/")} className="mt-4">
              トップに戻る
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-pink-50 to-rose-100">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">プレイヤー名入力</CardTitle>
          <CardDescription>
            各プレイヤーの名前を入力してください（任意）
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {state.players.map((player) => (
              <div key={player.id} className="space-y-2">
                <label htmlFor={`player-${player.id}`} className="text-sm font-medium">
                  プレイヤー {player.id}
                </label>
                <Input
                  id={`player-${player.id}`}
                  type="text"
                  value={names[player.id] || ""}
                  onChange={(e) => handleNameChange(player.id, e.target.value)}
                  placeholder={`プレイヤー${player.id}`}
                  className="text-lg"
                  maxLength={20}
                />
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <Button onClick={handleStart} size="lg" className="w-full">
              名前を決定してゲーム開始
            </Button>
            <Button
              onClick={handleSkip}
              variant="outline"
              size="lg"
              className="w-full"
            >
              スキップ（デフォルト名で開始）
            </Button>
          </div>

          <div className="text-xs text-muted-foreground space-y-1 p-4 bg-muted rounded-lg">
            <p className="font-semibold">ヒント:</p>
            <p>• 名前を入力すると、ゲーム中に識別しやすくなります</p>
            <p>• 空欄の場合は「プレイヤー1」などのデフォルト名が使われます</p>
            <p>• 最大20文字まで入力できます</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
