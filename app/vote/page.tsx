"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useGame } from "@/contexts/gameContext"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function VotePage() {
  const router = useRouter()
  const { state, castVote, setGamePhase } = useGame()
  const [currentVoterIndex, setCurrentVoterIndex] = useState(0)
  const [selectedTarget, setSelectedTarget] = useState<number | null>(null)
  const [isVoteConfirmed, setIsVoteConfirmed] = useState(false)

  const currentVoter = state.players[currentVoterIndex]
  // 自分自身とマスターを投票対象から除外
  const votableTargets = state.players.filter(
    (p) => p.id !== currentVoter?.id && p.role !== "master"
  )

  useEffect(() => {
    // 現在の投票者が既に投票済みの場合、選択を復元
    const existingVote = state.votes.find((v) => v.voterId === currentVoter?.id)
    if (existingVote) {
      setSelectedTarget(existingVote.targetId)
      setIsVoteConfirmed(true)
    } else {
      setSelectedTarget(null)
      setIsVoteConfirmed(false)
    }
  }, [currentVoterIndex, currentVoter?.id, state.votes])

  const handleSelectTarget = (targetId: number) => {
    setSelectedTarget(targetId)
  }

  const handleConfirmVote = () => {
    if (selectedTarget === null) {
      alert("投票先を選択してください")
      return
    }

    castVote(currentVoter.id, selectedTarget)
    setIsVoteConfirmed(true)
  }

  const handleNextVoter = () => {
    if (currentVoterIndex < state.players.length - 1) {
      setCurrentVoterIndex(currentVoterIndex + 1)
      setSelectedTarget(null)
      setIsVoteConfirmed(false)
    } else {
      setGamePhase("result")
      router.push("/result")
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "master":
        return "bg-yellow-100 border-yellow-300 hover:bg-yellow-200"
      case "insider":
        return "bg-red-100 border-red-300 hover:bg-red-200"
      default:
        return "bg-blue-100 border-blue-300 hover:bg-blue-200"
    }
  }

  if (!currentVoter) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card>
          <CardContent className="pt-6">
            <p>エラー: ゲーム情報が見つかりません</p>
            <Button onClick={() => router.push("/")} className="mt-4">
              トップに戻る
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-violet-50 to-purple-100">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">投票フェーズ</CardTitle>
          <CardDescription>
            プレイヤー {currentVoterIndex + 1} / {state.players.length}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center space-y-2">
            <p className="text-2xl font-bold">{currentVoter.name}</p>
            <p className="text-sm text-muted-foreground">
              インサイダーだと思うプレイヤーを選んでください
            </p>
          </div>

          {!isVoteConfirmed ? (
            <>
              <div className="grid grid-cols-2 gap-3">
                {votableTargets.map((player) => (
                  <Card
                    key={player.id}
                    className={`cursor-pointer transition-all ${
                      selectedTarget === player.id
                        ? "ring-4 ring-primary shadow-lg scale-105"
                        : "hover:shadow-md"
                    } ${getRoleColor("commoner")}`}
                    onClick={() => handleSelectTarget(player.id)}
                  >
                    <CardContent className="p-6 text-center">
                      <p className="text-2xl font-bold">{player.name}</p>
                      {selectedTarget === player.id && (
                        <p className="text-sm text-primary font-semibold mt-2">選択中</p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Button
                onClick={handleConfirmVote}
                size="lg"
                className="w-full"
                disabled={selectedTarget === null}
              >
                この投票で確定
              </Button>
            </>
          ) : (
            <>
              <Alert className="bg-green-50 border-green-200">
                <AlertDescription className="text-center">
                  <p className="font-semibold text-green-700">
                    {state.players.find((p) => p.id === selectedTarget)?.name} に投票しました
                  </p>
                </AlertDescription>
              </Alert>

              <div className="text-center p-6 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">
                  スマホを次のプレイヤーに渡してください
                </p>
              </div>

              <Button onClick={handleNextVoter} size="lg" className="w-full">
                {currentVoterIndex < state.players.length - 1
                  ? "次のプレイヤーへ"
                  : "結果発表へ"}
              </Button>
            </>
          )}

          <div className="text-xs text-muted-foreground space-y-1 p-4 bg-muted rounded-lg">
            <p className="font-semibold">投票のルール:</p>
            <p>• 各プレイヤーは1人に投票します（マスターは対象外）</p>
            <p>• 最多票を獲得したプレイヤーがインサイダーなら庶民の勝利</p>
            <p>• インサイダーがバレなければインサイダーの勝利</p>
          </div>

          <div className="text-xs text-muted-foreground text-center">
            投票済み: {state.votes.length} / {state.players.length}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
