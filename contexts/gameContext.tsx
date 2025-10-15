"use client"

import React, { createContext, useContext, useState, useCallback } from "react"
import { GameState, GameContextType, Player, Vote, GameResult } from "@/types/game"

const initialState: GameState = {
  playerCount: 0,
  players: [],
  topic: "",
  questionTime: 180,  // デフォルト3分
  discussionTime: 180,  // 議論時間（質問フェーズの残り時間）
  currentVoter: 0,
  votes: [],
  gamePhase: "setup",
}

const GameContext = createContext<GameContextType | undefined>(undefined)

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GameState>(initialState)

  // プレイヤー数を設定
  const setPlayerCount = useCallback((count: number) => {
    setState((prev) => {
      // プレイヤー数に応じて初期プレイヤーを作成
      const players: Player[] = Array.from({ length: count }, (_, i) => ({
        id: i + 1,
        name: `プレイヤー${i + 1}`,
        role: "commoner",
        votedFor: null,
      }))

      return {
        ...prev,
        playerCount: count,
        players,
      }
    })
  }, [])

  // プレイヤー名を設定
  const setPlayerName = useCallback((playerId: number, name: string) => {
    setState((prev) => ({
      ...prev,
      players: prev.players.map((p) =>
        p.id === playerId ? { ...p, name } : p
      ),
    }))
  }, [])

  // 質問時間を設定
  const setQuestionTime = useCallback((seconds: number) => {
    setState((prev) => ({
      ...prev,
      questionTime: seconds,
    }))
  }, [])

  // 議論時間を設定
  const setDiscussionTime = useCallback((seconds: number) => {
    setState((prev) => ({
      ...prev,
      discussionTime: seconds,
    }))
  }, [])

  // 役職を割り当て（マスター1、インサイダー1、残りは庶民）
  const assignRoles = useCallback(() => {
    setState((prev) => {
      // 既存のプレイヤー（名前付き）をコピー
      const players = prev.players.map((p) => ({ ...p }))

      // ランダムにマスターとインサイダーを割り当て
      const shuffled = [...players].sort(() => Math.random() - 0.5)
      shuffled[0].role = "master"
      shuffled[1].role = "insider"

      // IDでソート
      players.sort((a, b) => a.id - b.id)

      return {
        ...prev,
        players,
        gamePhase: "roles",
      }
    })
  }, [])

  // お題を設定
  const setTopic = useCallback((topic: string) => {
    setState((prev) => ({
      ...prev,
      topic,
    }))
  }, [])

  // ゲームフェーズを設定
  const setGamePhase = useCallback((phase: GameState["gamePhase"]) => {
    setState((prev) => ({
      ...prev,
      gamePhase: phase,
    }))
  }, [])

  // 投票を記録
  const castVote = useCallback((voterId: number, targetId: number) => {
    setState((prev) => {
      // 既存の投票を削除（再投票の場合）
      const filteredVotes = prev.votes.filter((v) => v.voterId !== voterId)

      return {
        ...prev,
        votes: [...filteredVotes, { voterId, targetId }],
        players: prev.players.map((p) =>
          p.id === voterId ? { ...p, votedFor: targetId } : p
        ),
      }
    })
  }, [])

  // 次の投票者に移動
  const nextVoter = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentVoter: prev.currentVoter + 1,
    }))
  }, [])

  // 結果を計算
  const calculateResult = useCallback((): GameResult => {
    // 投票数を集計
    const voteCounts: { [key: number]: number } = {}
    state.votes.forEach((vote) => {
      voteCounts[vote.targetId] = (voteCounts[vote.targetId] || 0) + 1
    })

    // 最多得票者を特定
    let mostVotedPlayerId = 0
    let mostVotedCount = 0
    Object.entries(voteCounts).forEach(([playerId, count]) => {
      if (count > mostVotedCount) {
        mostVotedCount = count
        mostVotedPlayerId = Number(playerId)
      }
    })

    // インサイダーを特定
    const insider = state.players.find((p) => p.role === "insider")
    const insiderId = insider?.id || 0
    const insiderRevealed = mostVotedPlayerId === insiderId

    // 投票分布を作成
    const voteDistribution = Object.entries(voteCounts).map(([playerId, count]) => ({
      playerId: Number(playerId),
      count,
    }))

    return {
      insiderRevealed,
      insiderId,
      mostVotedPlayerId,
      mostVotedCount,
      voteDistribution,
    }
  }, [state.votes, state.players])

  // ゲームをリセット（プレイヤー名は保持）
  const resetGame = useCallback(() => {
    setState((prev) => {
      // プレイヤー名を保持しながらリセット
      const players = prev.players.map((p) => ({
        ...p,
        role: "commoner" as const,
        votedFor: null,
      }))

      return {
        ...initialState,
        playerCount: prev.playerCount,
        players,
      }
    })
  }, [])

  const value: GameContextType = {
    state,
    setPlayerCount,
    setPlayerName,
    setQuestionTime,
    setDiscussionTime,
    assignRoles,
    setTopic,
    castVote,
    nextVoter,
    calculateResult,
    resetGame,
    setGamePhase,
  }

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

export function useGame() {
  const context = useContext(GameContext)
  if (context === undefined) {
    throw new Error("useGame must be used within a GameProvider")
  }
  return context
}
