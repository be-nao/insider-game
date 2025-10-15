"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useGame } from "@/contexts/gameContext"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function DiscussionPage() {
  const router = useRouter()
  const { state, setGamePhase } = useGame()
  const DISCUSSION_TIME = state.discussionTime  // コンテキストから質問フェーズの残り時間を取得
  const [timeLeft, setTimeLeft] = useState(DISCUSSION_TIME)
  const [isRunning, setIsRunning] = useState(false)

  // discussionTimeが変更された場合にtimeLeftを更新
  useEffect(() => {
    setTimeLeft(DISCUSSION_TIME)
  }, [DISCUSSION_TIME])

  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          setIsRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning])

  const handleStart = () => {
    setIsRunning(true)
  }

  const handlePause = () => {
    setIsRunning(false)
  }

  const handleReset = () => {
    setTimeLeft(DISCUSSION_TIME)
    setIsRunning(false)
  }

  const handleNext = () => {
    setGamePhase("vote")
    router.push("/vote")
  }

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const progress = ((DISCUSSION_TIME - timeLeft) / DISCUSSION_TIME) * 100
  const totalMinutes = Math.floor(DISCUSSION_TIME / 60)

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-orange-50 to-red-100">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">議論フェーズ</CardTitle>
          <CardDescription>制限時間: {totalMinutes}分</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center space-y-4">
            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-6 border-2 border-orange-200">
              <p className="text-lg font-bold text-orange-700 mb-2">
                インサイダーを見つけよう！
              </p>
              <p className="text-sm text-muted-foreground">
                誰がインサイダーか議論しましょう
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-inner">
              <div className="text-8xl font-bold font-mono text-center">
                {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
              </div>
            </div>

            <Progress value={progress} className="h-3" />
          </div>

          <div className="space-y-3">
            {!isRunning && timeLeft === DISCUSSION_TIME && (
              <Button onClick={handleStart} size="lg" className="w-full">
                タイマー開始
              </Button>
            )}

            {isRunning && (
              <Button onClick={handlePause} variant="secondary" size="lg" className="w-full">
                一時停止
              </Button>
            )}

            {!isRunning && timeLeft < DISCUSSION_TIME && timeLeft > 0 && (
              <>
                <Button onClick={handleStart} size="lg" className="w-full">
                  再開
                </Button>
                <Button onClick={handleReset} variant="outline" size="lg" className="w-full">
                  リセット
                </Button>
              </>
            )}

            {timeLeft === 0 && (
              <div className="space-y-3">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
                  <p className="text-red-600 font-semibold">時間切れです！</p>
                  <p className="text-sm text-red-500 mt-1">投票フェーズに進みましょう</p>
                </div>
                <Button onClick={handleReset} variant="outline" size="lg" className="w-full">
                  タイマーをリセット
                </Button>
              </div>
            )}

            <Button
              onClick={handleNext}
              variant="outline"
              size="lg"
              className="w-full mt-4 border-2"
            >
              投票フェーズへ進む
            </Button>
          </div>

          <div className="text-xs text-muted-foreground space-y-1 p-4 bg-muted rounded-lg">
            <p className="font-semibold">議論フェーズの進め方:</p>
            <p>• お題は「{state.topic}」でした</p>
            <p>• 誰がインサイダーか議論しましょう</p>
            <p>• 質問の内容や答え方を振り返りましょう</p>
            <p>• 不自然な質問や誘導があったか確認</p>
            <p>• 議論後、投票でインサイダーを特定します</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
