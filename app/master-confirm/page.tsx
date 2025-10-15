"use client"

import { useRouter } from "next/navigation"
import { useGame } from "@/contexts/gameContext"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function MasterConfirmPage() {
  const router = useRouter()
  const { state } = useGame()

  // マスターを探す
  const master = state.players.find((p) => p.role === "master")

  const handleProceed = () => {
    router.push("/topic")
  }

  if (!master) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card>
          <CardContent className="pt-6">
            <p>エラー: マスターが見つかりません</p>
            <Button onClick={() => router.push("/")} className="mt-4">
              トップに戻る
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-amber-50 to-yellow-100">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">マスター確認</CardTitle>
          <CardDescription>全員が役職を確認しました</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg p-6 border-2 border-yellow-200 space-y-4">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">マスターは</p>
              <p className="text-3xl font-bold text-yellow-700">{master.name}</p>
              <p className="text-sm text-muted-foreground mt-2">さんです</p>
            </div>
          </div>

          <div className="text-center p-6 bg-muted rounded-lg space-y-2">
            <p className="font-semibold text-lg">マスターの方へ</p>
            <p className="text-sm text-muted-foreground">
              次の画面でお題を決定してください
              <br />
              他の人に見られないように注意してください
            </p>
          </div>

          <div className="text-xs text-muted-foreground space-y-1 p-4 bg-muted rounded-lg">
            <p className="font-semibold">次のステップ:</p>
            <p>• マスターがお題を決定します</p>
            <p>• その後、全員が順番にお題確認画面を見ます</p>
            <p>• マスターとインサイダーのみお題が表示されます</p>
          </div>

          <Button onClick={handleProceed} size="lg" className="w-full">
            お題確認へ進む
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
