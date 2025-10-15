"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useGame } from "@/contexts/gameContext"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function QuestionPage() {
  const router = useRouter()
  const { state, setGamePhase, setDiscussionTime } = useGame()
  const QUESTION_TIME = state.questionTime  // コンテキストから取得
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME)
  const [isRunning, setIsRunning] = useState(false)

  // questionTimeが変更された場合にtimeLeftを更新
  useEffect(() => {
    setTimeLeft(QUESTION_TIME)
  }, [QUESTION_TIME])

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
    setTimeLeft(QUESTION_TIME)
    setIsRunning(false)
  }

  const handleNext = () => {
    // 質問フェーズの残り時間を議論フェーズの時間として保存
    setDiscussionTime(timeLeft)
    setGamePhase("discussion")
    router.push("/discussion")
  }

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const progress = ((QUESTION_TIME - timeLeft) / QUESTION_TIME) * 100
  const totalMinutes = Math.floor(QUESTION_TIME / 60)

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-cyan-50 to-blue-100">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">質問タイム</CardTitle>
          <CardDescription>制限時間: {totalMinutes}分</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center space-y-4">
            <div className="bg-white rounded-lg p-8 shadow-inner">
              <div className="text-8xl font-bold font-mono text-center">
                {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
              </div>
            </div>

            <Progress value={progress} className="h-3" />
          </div>

          <div className="space-y-3">
            {!isRunning && timeLeft === QUESTION_TIME && (
              <Button onClick={handleStart} size="lg" className="w-full">
                タイマー開始
              </Button>
            )}

            {isRunning && (
              <Button onClick={handlePause} variant="secondary" size="lg" className="w-full">
                一時停止
              </Button>
            )}

            {!isRunning && timeLeft < QUESTION_TIME && timeLeft > 0 && (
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
              議論フェーズへ進む
            </Button>
          </div>

          <div className="text-xs text-muted-foreground space-y-1 p-4 bg-muted rounded-lg">
            <p className="font-semibold">質問フェーズの進め方:</p>
            <p>• マスターに質問してお題を当てましょう</p>
            <p>• マスターは「はい」「いいえ」で答えます</p>
            <p>• インサイダーは庶民のふりをしましょう</p>
            <p>• 時間内にお題を当てられるか挑戦！</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
