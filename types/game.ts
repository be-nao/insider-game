export type Role = "master" | "insider" | "commoner"

export interface Player {
  id: number
  name: string
  role: Role
  votedFor: number | null
}

export interface Vote {
  voterId: number
  targetId: number
}

export interface GameState {
  playerCount: number
  players: Player[]
  topic: string
  questionTime: number  // 質問時間（秒）
  discussionTime: number  // 議論時間（秒）- 質問フェーズの残り時間
  currentVoter: number
  votes: Vote[]
  gamePhase: "setup" | "roles" | "topic" | "question" | "discussion" | "vote" | "result"
}

export interface GameContextType {
  state: GameState
  setPlayerCount: (count: number) => void
  setPlayerName: (playerId: number, name: string) => void
  setQuestionTime: (seconds: number) => void
  setDiscussionTime: (seconds: number) => void
  assignRoles: () => void
  setTopic: (topic: string) => void
  castVote: (voterId: number, targetId: number) => void
  nextVoter: () => void
  calculateResult: () => GameResult
  resetGame: () => void
  setGamePhase: (phase: GameState["gamePhase"]) => void
}

export interface GameResult {
  insiderRevealed: boolean
  insiderId: number
  mostVotedPlayerId: number
  mostVotedCount: number
  voteDistribution: { playerId: number; count: number }[]
}
