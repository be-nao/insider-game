"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useGame } from "@/contexts/gameContext"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { GameResult } from "@/types/game"

export default function ResultPage() {
  const router = useRouter()
  const { state, calculateResult, resetGame, assignRoles, setGamePhase } = useGame()
  const [result, setResult] = useState<GameResult | null>(null)

  useEffect(() => {
    const gameResult = calculateResult()
    setResult(gameResult)
  }, [calculateResult])

  const handlePlayAgain = () => {
    resetGame()
    // プレイヤー名を引き継いで、役職を再割り当て
    assignRoles()
    setGamePhase("roles")
    router.push("/roles")
  }

  const handleNewGame = () => {
    resetGame()
    router.push("/")
  }

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card>
          <CardContent className="pt-6">
            <p>結果を計算中...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const insider = state.players.find((p) => p.role === "insider")
  const master = state.players.find((p) => p.role === "master")
  const mostVotedPlayer = state.players.find((p) => p.id === result.mostVotedPlayerId)

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-amber-50 to-orange-100">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl">ゲーム終了</CardTitle>
          <CardDescription>投票結果</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {result.insiderRevealed ? (
            <Alert className="bg-green-50 border-green-300">
              <AlertTitle className="text-2xl font-bold text-green-700 text-center">
                庶民の勝利！
              </AlertTitle>
              <AlertDescription className="text-center text-green-600 mt-2">
                インサイダーを見つけ出しました
              </AlertDescription>
            </Alert>
          ) : (
            <Alert className="bg-red-50 border-red-300">
              <AlertTitle className="text-2xl font-bold text-red-700 text-center">
                インサイダーの勝利！
              </AlertTitle>
              <AlertDescription className="text-center text-red-600 mt-2">
                インサイダーはバレずに逃げ切りました
              </AlertDescription>
            </Alert>
          )}

          <div className="space-y-4">
            <div className="bg-white rounded-lg p-6 border-2">
              <h3 className="font-semibold text-lg mb-4 text-center">投票結果</h3>
              <div className="space-y-2">
                {result.voteDistribution
                  .sort((a, b) => b.count - a.count)
                  .map((vote) => {
                    const player = state.players.find((p) => p.id === vote.playerId)
                    const isInsider = player?.role === "insider"
                    const isMostVoted = vote.playerId === result.mostVotedPlayerId

                    return (
                      <div
                        key={vote.playerId}
                        className={`flex items-center justify-between p-4 rounded-lg ${
                          isMostVoted ? "bg-amber-100 border-2 border-amber-400" : "bg-gray-50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-semibold text-lg">
                            {player?.name}
                          </span>
                          {isInsider && (
                            <span className="text-xs px-2 py-1 bg-red-500 text-white rounded-full font-semibold">
                              インサイダー
                            </span>
                          )}
                          {player?.role === "master" && (
                            <span className="text-xs px-2 py-1 bg-yellow-500 text-white rounded-full font-semibold">
                              マスター
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-2xl font-bold">{vote.count}</span>
                          <span className="text-sm text-muted-foreground">票</span>
                        </div>
                      </div>
                    )
                  })}
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border-2 border-purple-200">
              <h3 className="font-semibold text-lg mb-4 text-center">役職公開</h3>
              <div className="space-y-2">
                {state.players.map((player) => (
                  <div
                    key={player.id}
                    className="flex items-center justify-between p-3 bg-white rounded-lg"
                  >
                    <span className="font-semibold">{player.name}</span>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        player.role === "master"
                          ? "bg-yellow-100 text-yellow-700"
                          : player.role === "insider"
                          ? "bg-red-100 text-red-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {player.role === "master"
                        ? "マスター"
                        : player.role === "insider"
                        ? "インサイダー"
                        : "庶民"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-muted rounded-lg p-4 text-center">
              <p className="text-sm text-muted-foreground mb-1">お題</p>
              <p className="text-2xl font-bold">{state.topic}</p>
            </div>
          </div>

          <div className="space-y-3">
            <Button onClick={handlePlayAgain} size="lg" className="w-full">
              同じメンバーでもう一度遊ぶ
            </Button>
            <Button
              onClick={handleNewGame}
              variant="outline"
              size="lg"
              className="w-full"
            >
              メンバーを変更して新しいゲーム
            </Button>
          </div>

          <div className="text-xs text-muted-foreground space-y-1 p-4 bg-muted rounded-lg">
            <p className="font-semibold">ゲーム統計:</p>
            <p>• 総投票数: {state.votes.length}</p>
            <p>• 最多得票: {result.mostVotedCount}票</p>
            <p>
              • インサイダー:{" "}
              {result.insiderRevealed ? "特定された" : "逃げ切った"}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
