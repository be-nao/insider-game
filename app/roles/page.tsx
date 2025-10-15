"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useGame } from "@/contexts/gameContext"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function RolesPage() {
  const router = useRouter()
  const { state } = useGame()
  const [currentPlayer, setCurrentPlayer] = useState(0)
  const [isRevealed, setIsRevealed] = useState(false)

  const player = state.players[currentPlayer]

  const handleReveal = () => {
    setIsRevealed(true)
  }

  const handleNext = () => {
    if (currentPlayer < state.players.length - 1) {
      setCurrentPlayer(currentPlayer + 1)
      setIsRevealed(false)
    } else {
      router.push("/master-confirm")
    }
  }

  if (!player) {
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

  const roleDisplay = {
    master: { name: "マスター", color: "text-yellow-600", bg: "bg-yellow-50", description: "お題を知っています" },
    insider: { name: "インサイダー", color: "text-red-600", bg: "bg-red-50", description: "お題を知っています（バレないように！）" },
    commoner: { name: "庶民", color: "text-blue-600", bg: "bg-blue-50", description: "お題を当てましょう" },
  }

  const roleInfo = roleDisplay[player.role]

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-50 to-pink-100">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">役職確認</CardTitle>
          <CardDescription>
            プレイヤー {currentPlayer + 1} / {state.players.length}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {!isRevealed ? (
            <>
              <div className="text-center space-y-4">
                <p className="text-2xl font-bold">{player.name}</p>
                <p className="text-sm text-muted-foreground">
                  他の人に見られないように注意して、
                  <br />
                  ボタンを押して役職を確認してください
                </p>
              </div>
              <Button onClick={handleReveal} size="lg" className="w-full">
                役職を確認する
              </Button>
            </>
          ) : (
            <>
              <div className={`${roleInfo.bg} rounded-lg p-8 text-center space-y-4`}>
                <p className="text-sm text-muted-foreground">あなたの役職は</p>
                <p className={`text-4xl font-bold ${roleInfo.color}`}>{roleInfo.name}</p>
                <p className="text-sm">{roleInfo.description}</p>
              </div>

              <div className="text-xs text-muted-foreground space-y-1 p-4 bg-muted rounded-lg">
                {player.role === "master" && (
                  <>
                    <p>マスターの役割:</p>
                    <p>• 次の画面でお題を確認します</p>
                    <p>• 質問に答えてお題を当てさせましょう</p>
                    <p>• インサイダーを見つけましょう</p>
                  </>
                )}
                {player.role === "insider" && (
                  <>
                    <p>インサイダーの役割:</p>
                    <p>• 次の画面でお題を確認します</p>
                    <p>• 庶民のふりをして質問しましょう</p>
                    <p>• バレないように気をつけて！</p>
                  </>
                )}
                {player.role === "commoner" && (
                  <>
                    <p>庶民の役割:</p>
                    <p>• お題は知らされません</p>
                    <p>• 質問をしてお題を当てましょう</p>
                    <p>• その後、インサイダーを見つけましょう</p>
                  </>
                )}
              </div>

              <Button onClick={handleNext} size="lg" className="w-full">
                {currentPlayer < state.players.length - 1 ? "次のプレイヤーへ" : "全員確認完了"}
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
