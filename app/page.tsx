"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useGame } from "@/contexts/gameContext"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  const router = useRouter()
  const { setPlayerCount, setQuestionTime } = useGame()
  const [count, setCount] = useState<number>(4)
  const [questionMinutes, setQuestionMinutes] = useState<number>(3)

  const handleStart = () => {
    if (count < 3 || count > 10) {
      alert("プレイヤー数は3〜10人の間で選択してください")
      return
    }

    if (questionMinutes < 1 || questionMinutes > 30) {
      alert("質問時間は1〜30分の間で選択してください")
      return
    }

    setPlayerCount(count)
    setQuestionTime(questionMinutes * 60)  // 分を秒に変換
    router.push("/names")
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 to-indigo-100">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">インサイダーゲーム</CardTitle>
          <CardDescription>プレイヤー人数を選択してください</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="playerCount" className="text-sm font-medium">
              プレイヤー数（3〜10人）
            </label>
            <Input
              id="playerCount"
              type="number"
              min={3}
              max={10}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="text-center text-2xl font-semibold h-14"
            />
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setCount((prev) => Math.max(3, prev - 1))}
              className="flex-1"
            >
              −
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => setCount((prev) => Math.min(10, prev + 1))}
              className="flex-1"
            >
              +
            </Button>
          </div>

          <div className="space-y-2">
            <label htmlFor="questionTime" className="text-sm font-medium">
              質問時間（1〜30分）
            </label>
            <Input
              id="questionTime"
              type="number"
              min={1}
              max={30}
              value={questionMinutes}
              onChange={(e) => setQuestionMinutes(Number(e.target.value))}
              className="text-center text-2xl font-semibold h-14"
            />
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setQuestionMinutes((prev) => Math.max(1, prev - 1))}
              className="flex-1"
            >
              −
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => setQuestionMinutes((prev) => Math.min(30, prev + 1))}
              className="flex-1"
            >
              +
            </Button>
          </div>

          <Button onClick={handleStart} size="lg" className="w-full text-lg">
            ゲームを開始
          </Button>

          <div className="text-xs text-muted-foreground space-y-1 pt-4 border-t">
            <p>マスター: 1名（お題を知っている）</p>
            <p>インサイダー: 1名（お題を知っている）</p>
            <p>庶民: 残りの人数（お題を知らない）</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
