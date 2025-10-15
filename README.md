# インサイダーゲーム

Next.js App Router を用いたブラウザベースのインサイダーゲーム。スマホ1台を回して遊ぶオフライン型ゲームです。

## 特徴

- Next.js 14 App Router ベース
- TypeScript で型安全
- Tailwind CSS + shadcn/ui で美しいUI
- Context API による状態管理（Phase 1）
- レスポンシブデザイン（スマホ最適化）

## ゲームの流れ

### 1. プレイヤー数入力（`/`）

**画面内容:**
- タイトル「インサイダーゲーム」
- プレイヤー数入力フォーム（3〜10人）
- +/- ボタンで人数調整
- 「ゲームを開始」ボタン
- 役職の説明（マスター、インサイダー、庶民）

**操作:**
1. プレイヤー人数を選択（3〜10人）
2. 「ゲームを開始」ボタンをタップ

**状態変化:**
- `playerCount` が設定される
- `players` 配列が生成される（デフォルト名: プレイヤー1, プレイヤー2...）

**次の画面:** `/names`

---

### 2. プレイヤー名入力（`/names`）⭐新規追加

**画面内容:**
- タイトル「プレイヤー名入力」
- 各プレイヤーの名前入力フォーム（最大20文字）
- グリッドレイアウト（1列 or 2列）
- 「名前を決定してゲーム開始」ボタン
- 「スキップ（デフォルト名で開始）」ボタン
- ヒント説明

**操作:**
1. 各プレイヤーの名前を入力（任意）
2. 「名前を決定してゲーム開始」をタップ、または「スキップ」

**重要なポイント:**
- ⭐名前を入力すると、ゲーム中に識別しやすくなる
- 空欄の場合は「プレイヤー1」などのデフォルト名が使われる
- 最大20文字まで入力可能

**状態変化:**
- 各プレイヤーの `name` が更新される
- 役職がランダムに割り当てられる
- `gamePhase` が "roles" に変更

**次の画面:** `/roles`

---

### 3. 役職配布（`/roles`）

---

**画面内容:**
- 進捗表示「プレイヤー X / 総人数」
- **プレイヤー名**を大きく表示⭐
- 「役職を確認する」ボタン（未確認時）
- 役職表示カード（確認後）
  - マスター: 黄色背景
  - インサイダー: 赤色背景
  - 庶民: 青色背景
- 役職ごとの説明
- 「次のプレイヤーへ」または「お題確認へ」ボタン

**操作:**
1. プレイヤー1が「役職を確認する」をタップ
2. 自分の役職を確認（他の人に見られないように注意）
3. 「次のプレイヤーへ」をタップしてスマホを次の人に渡す
4. 全員が確認するまで繰り返し

**重要なポイント:**
- ⭐プレイヤー名が表示されるので、誰の番か分かりやすい
- スマホを1台ずつ回して使う
- 他のプレイヤーに役職を見られないようにする
- 全員が確認したら「お題確認へ」に進む

**状態変化:**
- なし（役職は既に割り当て済み）

**次の画面:** `/topic`

---

### 4. お題確認（`/topic`）

**画面内容:**

**4-1. お題設定（マスターのみ）:**
- 「マスターがお題を決めます」
- お題入力フォーム（ランダムなお題が事前に表示）
- 「このお題で決定」ボタン

**4-2. お題確認（全プレイヤー順番に）:**
- **プレイヤー名**を大きく表示⭐（役職は表示しない）
- 「お題を確認する」ボタン
- お題表示（マスター・インサイダーのみ）
- 「お題は見えません」（庶民の場合）
- 役職ごとの説明（自分の役職のみ表示）
- 「次のプレイヤーへ」または「質問フェーズへ」ボタン

**操作:**
1. マスターがお題を決定（変更も可能）
2. 各プレイヤーが順番に「お題を確認する」をタップ
   - マスター・インサイダー: お題が表示される
   - 庶民: 「お題は見えません」と表示される
3. 「次のプレイヤーへ」でスマホを次の人に渡す
4. 全員が確認するまで繰り返し
5. 「質問フェーズへ」に進む

**重要なポイント:**
- ⭐**プレイヤー名が表示されるので、誰の番か分かりやすい**
- ⭐**全プレイヤーが順番に確認することで、誰がマスター/インサイダーかバレない**
- 庶民も画面を見ることで、役職を隠せる
- マスターとインサイダーのみお題が見える
- お題のサンプル: 「犬」「猫」「りんご」「電車」など

**状態変化:**
- `topic` が設定される
- `gamePhase` が "question" に変更

**次の画面:** `/question`

---

### 5. 質問タイム（`/question`）

**画面内容:**
- お題の表示（全員が見える）
- カウントダウンタイマー（3分 = 180秒）
- MM:SS 形式の大きな表示
- プログレスバー
- タイマー操作ボタン:
  - 「タイマー開始」
  - 「一時停止」
  - 「再開」
  - 「リセット」
- 「投票フェーズへ進む」ボタン
- 質問フェーズの進め方説明

**操作:**
1. 「タイマー開始」をタップ
2. 庶民がマスターに質問する
   - マスターは「はい」「いいえ」で答える
3. インサイダーは庶民のふりをして質問する
4. お題を当てる
5. タイマー終了、または「投票フェーズへ進む」をタップ

**ゲームのポイント:**
- マスターは正直に答える
- インサイダーは庶民のふりをする（バレないように）
- 庶民はお題を当てることを目指す
- インサイダーは庶民を助けつつバレないようにする

**状態変化:**
- `gamePhase` が "vote" に変更

**次の画面:** `/vote`

---

### 6. 投票フェーズ（`/vote`）⭐新規実装

**画面内容:**
- 進捗表示「プレイヤー X / 総人数」
- **プレイヤー名**を大きく表示⭐
- 投票対象のカード（2列グリッド表示）
  - **プレイヤー名**で表示⭐
  - 自分以外のプレイヤーが表示される（マスターは除外）
  - カードをタップで選択
  - 選択中のカードは青い枠でハイライト
- 「この投票で確定」ボタン
- 投票確定後:
  - 緑色の確認メッセージ（投票先の名前を表示⭐）
  - 「次のプレイヤーへ」または「結果発表へ」ボタン
- 投票のルール説明
- 投票済み人数の表示

**操作:**
1. 各プレイヤーがインサイダーだと思う人のカードをタップ
2. 「この投票で確定」をタップ
3. 確認画面が表示される
4. 「次のプレイヤーへ」をタップしてスマホを次の人に渡す
5. 全プレイヤーが投票するまで繰り返し
6. 最後のプレイヤーは「結果発表へ」をタップ

**重要なポイント:**
- ⭐**プレイヤー名で表示されるので、誰に投票するか分かりやすい**
- 各プレイヤーは1人に投票
- ⭐**マスターは投票対象外**（インサイダー or 庶民のみ）
- 自分自身には投票できない
- スマホを回して順番に投票
- 投票は秘密（他の人に見られないように）

**状態変化:**
- `votes` 配列に投票が追加される
- 各 `player.votedFor` が更新される
- `gamePhase` が "result" に変更

**次の画面:** `/result`

---

### 7. 結果発表（`/result`）⭐新規実装

**画面内容:**

**7-1. 勝敗判定:**
- 緑色のAlert: 「庶民の勝利！」（インサイダーがバレた場合）
- 赤色のAlert: 「インサイダーの勝利！」（インサイダーがバレなかった場合）

**7-2. 投票結果:**
- **プレイヤー名**と得票数を降順で表示⭐
- 最多得票者は黄色背景でハイライト
- インサイダーには「インサイダー」バッジ
- マスターには「マスター」バッジ
- 得票数を大きく表示

**7-3. 役職公開:**
- **プレイヤー名**と役職を公開⭐
- マスター: 黄色バッジ
- インサイダー: 赤色バッジ
- 庶民: 青色バッジ

**7-4. お題の表示:**
- 今回のお題を表示

**7-5. ゲーム統計:**
- 総投票数
- 最多得票数
- インサイダーの結果（特定された/逃げ切った）

**7-6. アクション:** ⭐更新
- 「同じメンバーでもう一度遊ぶ」ボタン（名前を引き継いで再プレイ）
- 「メンバーを変更して新しいゲーム」ボタン（完全リセット）

**勝敗判定ロジック:**
```typescript
// 最多得票者がインサイダーなら庶民の勝利
if (mostVotedPlayerId === insiderId) {
  // 庶民の勝利
  insiderRevealed = true
} else {
  // インサイダーの勝利
  insiderRevealed = false
}
```

**操作:**
1. 投票結果を確認
2. インサイダーがバレたかを確認
3. 役職を確認
4. 再プレイのオプション選択:
   - ⭐「同じメンバーでもう一度遊ぶ」→ プレイヤー名を保持して `/roles` へ
   - 「メンバーを変更して新しいゲーム」→ 完全リセットして `/` へ

**状態変化:**
- ⭐「同じメンバーでもう一度遊ぶ」の場合:
  - プレイヤー名とプレイヤー数を**保持**
  - 役職、投票、お題などゲーム状態をリセット
  - `gamePhase` が "roles" に変更
- 「メンバーを変更して新しいゲーム」の場合:
  - 全状態がリセットされる
  - `gamePhase` が "setup" に戻る

**次の画面:**
- 同じメンバー: `/roles` (名前入力をスキップ)
- 新しいゲーム: `/` (トップページ)

---

## 画面フロー図

```
┌─────────────────────────────────────────────────────────────┐
│                        ゲームフロー                          │
└─────────────────────────────────────────────────────────────┘

    [トップページ] ←──────────────────────────┐
         ↓                                    │
    プレイヤー数入力                          │
    (3〜10人)                                 │
         ↓                                    │
    [プレイヤー名入力] ⭐                     │
         ↓                                    │
    各プレイヤーの名前を入力                  │
    (任意、スキップ可能)                      │
         ↓                                    │
    役職をランダム割り当て                    │
         ↓                                    │
    [役職配布] ←─────────────┐              │
         ↓                    │              │
    全プレイヤーが順番に      │              │
    役職を確認                │              │
         ↓                    │              │
    [お題確認]                │              │
         ↓                    │              │
    マスターがお題を決定      │              │
         ↓                    │              │
    全プレイヤーが順番に      │              │
    お題を確認（役職に応じる）│              │
         ↓                    │              │
    [質問タイム]              │              │
         ↓                    │              │
    3分間の質問フェーズ       │              │
    (タイマー)                │              │
         ↓                    │              │
    [投票フェーズ] ⭐         │              │
         ↓                    │              │
    全プレイヤーが順番に投票  │              │
    (インサイダーだと思う人へ)│              │
         ↓                    │              │
    [結果発表] ⭐             │              │
         ↓                    │              │
    投票結果の集計            │              │
         ↓                    │              │
    勝敗判定                  │              │
    (インサイダーがバレたか？)│              │
         ↓                    │              │
    役職公開                  │              │
         ↓                    │              │
    ┌────────────────────┐ │              │
    │    再プレイの選択 ⭐    │ │              │
    └────────────────────┘ │              │
         ├─────────────────────┘              │
         │                                        │
    ┌────┴──────┐                              │
    ↓            ↓                              │
[同じメンバー] [メンバー変更]                   │
名前保持        完全リセット                    │
役職再割り当て                                  │
    │                                           │
    └───────────────────────────────────────┘
```

## 状態遷移図

```typescript
gamePhase の遷移:

"setup"
   ↓ (ゲーム開始 + 名前入力)
"roles"
   ↓ (全員が役職確認完了)
"topic"
   ↓ (お題設定完了)
"question"
   ↓ (質問フェーズ終了)
"vote" ⭐新規
   ↓ (全員が投票完了)
"result" ⭐新規
   ↓
   ├─ (同じメンバーでもう一度遊ぶ ⭐) → "roles" (名前を保持して再プレイ)
   └─ (メンバーを変更) → "setup" (完全リセット)
```

## データフロー

### プレイヤー数入力 → 名前入力 → 役職配布
```typescript
// Input
playerCount: 4

// Process (初期プレイヤー生成)
setPlayerCount(4) → デフォルト名でプレイヤー生成

// Output
players: [
  { id: 1, name: "プレイヤー1", role: "commoner", votedFor: null },
  { id: 2, name: "プレイヤー2", role: "commoner", votedFor: null },
  { id: 3, name: "プレイヤー3", role: "commoner", votedFor: null },
  { id: 4, name: "プレイヤー4", role: "commoner", votedFor: null }
]

// Process (名前入力) ⭐
setPlayerName(1, "太郎")
setPlayerName(2, "花子")
setPlayerName(3, "次郎")
setPlayerName(4, "美咲")

// Output (名前更新後)
players: [
  { id: 1, name: "太郎", role: "commoner", votedFor: null },
  { id: 2, name: "花子", role: "commoner", votedFor: null },
  { id: 3, name: "次郎", role: "commoner", votedFor: null },
  { id: 4, name: "美咲", role: "commoner", votedFor: null }
]

// Process (役職割り当て)
assignRoles() → ランダムに役職を割り当て

// Output (役職割り当て後)
players: [
  { id: 1, name: "太郎", role: "master", votedFor: null },
  { id: 2, name: "花子", role: "insider", votedFor: null },
  { id: 3, name: "次郎", role: "commoner", votedFor: null },
  { id: 4, name: "美咲", role: "commoner", votedFor: null }
]
```

### お題確認 → 質問タイム
```typescript
// Input
topic: "犬"

// Process
setTopic("犬")

// Output
topic: "犬"
gamePhase: "question"
```

### 投票フェーズ → 結果発表
```typescript
// Input (投票データ) ⭐名前付きプレイヤー
players: [
  { id: 1, name: "太郎", role: "master" },
  { id: 2, name: "花子", role: "insider" },
  { id: 3, name: "次郎", role: "commoner" },
  { id: 4, name: "美咲", role: "commoner" }
]
votes: [
  { voterId: 1, targetId: 2 },
  { voterId: 2, targetId: 3 },
  { voterId: 3, targetId: 2 },
  { voterId: 4, targetId: 2 }
]

// Process (集計)
calculateResult() → 投票を集計

// Output
result: {
  insiderRevealed: true,  // 花子がインサイダーでバレた
  insiderId: 2,
  mostVotedPlayerId: 2,
  mostVotedCount: 3,
  voteDistribution: [
    { playerId: 2, count: 3 },  // 花子: 3票
    { playerId: 3, count: 1 }   // 次郎: 1票
  ]
}
```

### 結果発表 → 再プレイ（名前保持） ⭐新規
```typescript
// Input (現在のゲーム状態)
state: {
  playerCount: 4,
  players: [
    { id: 1, name: "太郎", role: "master", votedFor: 2 },
    { id: 2, name: "花子", role: "insider", votedFor: 3 },
    { id: 3, name: "次郎", role: "commoner", votedFor: 2 },
    { id: 4, name: "美咲", role: "commoner", votedFor: 2 }
  ],
  topic: "犬",
  votes: [...],
  gamePhase: "result"
}

// Process (名前を保持してリセット)
resetGame() → プレイヤー名とプレイヤー数を保持

// Output (リセット後)
state: {
  playerCount: 4,  // 保持
  players: [
    { id: 1, name: "太郎", role: "commoner", votedFor: null },    // 名前保持 ⭐
    { id: 2, name: "花子", role: "commoner", votedFor: null },    // 名前保持 ⭐
    { id: 3, name: "次郎", role: "commoner", votedFor: null },    // 名前保持 ⭐
    { id: 4, name: "美咲", role: "commoner", votedFor: null }     // 名前保持 ⭐
  ],
  topic: "",       // リセット
  votes: [],       // リセット
  gamePhase: "setup"
}

// Process (役職再割り当て)
assignRoles() → 名前はそのままで役職をランダムに再割り当て

// Output (役職再割り当て後)
players: [
  { id: 1, name: "太郎", role: "commoner", votedFor: null },   // 役職変更
  { id: 2, name: "花子", role: "master", votedFor: null },     // 役職変更
  { id: 3, name: "次郎", role: "insider", votedFor: null },    // 役職変更
  { id: 4, name: "美咲", role: "commoner", votedFor: null }    // 役職変更
]
```

## セットアップ

### 依存関係のインストール

```bash
npm install
```

### 開発サーバーの起動

```bash
npm run dev
```

ブラウザで http://localhost:3000 を開きます。

### ビルド

```bash
npm run build
npm start
```

## 技術スタック

- **フレームワーク**: Next.js 14 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **UIコンポーネント**: shadcn/ui (Button, Card, Progress, Alert, Input)
- **状態管理**: Context API (React.createContext)
- **ルーティング**: Next.js App Router (useRouter)

## プロジェクト構造

```
insider-game/
├── app/
│   ├── page.tsx              # トップページ（人数入力）
│   ├── names/page.tsx        # プレイヤー名入力 ⭐新規
│   ├── roles/page.tsx        # 役職配布
│   ├── topic/page.tsx        # お題確認
│   ├── question/page.tsx     # 質問タイマー
│   ├── vote/page.tsx         # 投票フェーズ ⭐
│   ├── result/page.tsx       # 結果発表 ⭐
│   ├── layout.tsx            # ルートレイアウト
│   ├── providers.tsx         # Context Provider
│   └── globals.css           # グローバルCSS
├── components/
│   └── ui/                   # shadcn/ui コンポーネント
│       ├── button.tsx
│       ├── card.tsx
│       ├── progress.tsx
│       ├── input.tsx
│       └── alert.tsx
├── contexts/
│   └── gameContext.tsx       # ゲーム状態管理
├── types/
│   └── game.ts               # 型定義
└── lib/
    └── utils.ts              # ユーティリティ関数
```

## 状態管理（GameContext）

### 主要な型定義

```typescript
type Role = "master" | "insider" | "commoner"

interface Player {
  id: number
  name: string        // ⭐プレイヤー名
  role: Role
  votedFor: number | null
}

interface Vote {
  voterId: number
  targetId: number
}

interface GameState {
  playerCount: number
  players: Player[]
  topic: string
  currentVoter: number
  votes: Vote[]
  gamePhase: "setup" | "roles" | "topic" | "question" | "vote" | "result"
}
```

### 主要な関数

- `setPlayerCount(count)`: プレイヤー数を設定
- `setPlayerName(playerId, name)`: プレイヤー名を設定 ⭐新規
- `assignRoles()`: 役職をランダムに割り当て
- `setTopic(topic)`: お題を設定
- `castVote(voterId, targetId)`: 投票を記録 ⭐
- `calculateResult()`: 投票結果を集計 ⭐
- `resetGame()`: ゲームをリセット（⭐名前を保持）
- `setGamePhase(phase)`: ゲームフェーズを変更

## 各画面の詳細仕様

### 1. トップページ (`app/page.tsx`)

**使用コンポーネント:**
- `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`
- `Input` (type="number")
- `Button`

**主要な機能:**
- プレイヤー数の入力（3〜10人）
- +/- ボタンでの人数調整
- バリデーション（3未満、10超はアラート）

**状態管理:**
- ローカルステート: `count` (入力中の人数)
- Context 更新: `setPlayerCount()`

**画面遷移:**
- `router.push("/names")` ⭐変更（以前は /roles）

---

### 2. プレイヤー名入力ページ (`app/names/page.tsx`) ⭐新規追加

**使用コンポーネント:**
- `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`
- `Input` (プレイヤー名入力)
- `Button`

**主要な機能:**
- 各プレイヤーの名前入力フォーム
- グリッドレイアウト（2列表示）
- 最大20文字のバリデーション
- スキップ機能（デフォルト名でプレイ）

**状態管理:**
- ローカルステート: `names` (各プレイヤーの名前を管理)
- Context 更新: `setPlayerName()`, `assignRoles()`, `setGamePhase()`
- Context 参照: `state.players`

**ロジック:**
```typescript
const handleStart = () => {
  // Save all player names
  Object.entries(names).forEach(([id, name]) => {
    if (name.trim()) {
      setPlayerName(Number(id), name.trim())
    }
  })
  assignRoles()
  setGamePhase("roles")
  router.push("/roles")
}

const handleSkip = () => {
  // デフォルト名のままゲーム開始
  assignRoles()
  setGamePhase("roles")
  router.push("/roles")
}
```

**UI特徴:**
- 最大20文字制限
- リアルタイムバリデーション（赤文字で警告）
- スキップボタンで名前入力を省略可能
- 便利なヒント表示

**画面遷移:**
- `router.push("/roles")`

---

### 3. 役職配布ページ (`app/roles/page.tsx`)

**使用コンポーネント:**
- `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`
- `Button`

**主要な機能:**
- 各プレイヤーが順番に役職を確認
- 役職表示の制御（表示/非表示）
- 役職ごとの背景色とメッセージ

**状態管理:**
- ローカルステート:
  - `currentPlayer` (現在確認中のプレイヤー)
  - `isRevealed` (役職を表示中かどうか)
- Context 参照: `state.players`

**ロジック:**
```typescript
const roleDisplay = {
  master: { name: "マスター", color: "text-yellow-600", bg: "bg-yellow-50" },
  insider: { name: "インサイダー", color: "text-red-600", bg: "bg-red-50" },
  commoner: { name: "庶民", color: "text-blue-600", bg: "bg-blue-50" }
}
```

**画面遷移:**
- 全員確認完了後: `router.push("/topic")`

---

### 4. お題確認ページ (`app/topic/page.tsx`)

**使用コンポーネント:**
- `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`
- `Input` (お題入力)
- `Button`

**主要な機能:**
- お題のランダム生成（初期値）
- マスターによるお題の決定
- 全プレイヤーの順番お題確認（役職判定付き）

**状態管理:**
- ローカルステート:
  - `currentPlayerIndex` (確認中のプレイヤーインデックス)
  - `isRevealed` (お題を表示中かどうか)
  - `topicInput` (お題の入力値)
  - `isTopicSet` (お題が決定済みかどうか)
- Context 更新: `setTopic()`, `setGamePhase()`

**サンプルお題:**
```typescript
const SAMPLE_TOPICS = [
  "犬", "猫", "りんご", "電車", "富士山",
  "サッカー", "ピアノ", "カレー", "傘", "テレビ"
]
```

**役職判定ロジック:**
```typescript
const currentPlayer = state.players[currentPlayerIndex]
const canSeeTopic = currentPlayer.role === "master" || currentPlayer.role === "insider"

// 表示内容を分岐
{canSeeTopic ? (
  // マスター・インサイダー: お題を表示
  <p>{state.topic}</p>
) : (
  // 庶民: 「お題は見えません」を表示
  <p>お題は見えません</p>
)}
```

**重要な設計:**
- ⭐全プレイヤーが順番に画面を見ることで、誰がマスター/インサイダーかバレない
- プレイヤー番号のみ表示し、役職は表示しない
- 役職に応じて表示内容を動的に変更

**画面遷移:**
- 全員確認完了後: `router.push("/question")`

---

### 5. 質問タイマーページ (`app/question/page.tsx`)

**使用コンポーネント:**
- `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`
- `Progress` (進捗バー)
- `Button` (タイマー操作)

**主要な機能:**
- 3分（180秒）のカウントダウンタイマー
- タイマーの開始/停止/リセット
- プログレスバー表示

**状態管理:**
- ローカルステート:
  - `timeLeft` (残り時間)
  - `isRunning` (タイマー動作中かどうか)
- Context 更新: `setGamePhase()`

**タイマーロジック:**
```typescript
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
```

**画面遷移:**
- `router.push("/vote")`

---

### 6. 投票ページ (`app/vote/page.tsx`) ⭐新規実装

**使用コンポーネント:**
- `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`
- `Alert`, `AlertDescription`
- `Button`

**主要な機能:**
- 各プレイヤーの順番投票
- 投票対象の選択（カードUI）
- 投票確認画面
- 進捗表示

**状態管理:**
- ローカルステート:
  - `currentVoterIndex` (現在投票中のプレイヤー)
  - `selectedTarget` (選択中の投票先)
  - `isVoteConfirmed` (投票確定済みかどうか)
- Context 更新: `castVote()`, `setGamePhase()`
- Context 参照: `state.players`, `state.votes`

**投票ロジック:**
```typescript
// 投票対象のフィルタリング（自分自身とマスターを除外）
const votableTargets = state.players.filter(
  (p) => p.id !== currentVoter?.id && p.role !== "master"
)

// 投票先を選択
const handleSelectTarget = (targetId: number) => {
  setSelectedTarget(targetId)
}

// 投票を確定
const handleConfirmVote = () => {
  if (selectedTarget === null) {
    alert("投票先を選択してください")
    return
  }
  castVote(currentVoter.id, selectedTarget)
  setIsVoteConfirmed(true)
}

// 次のプレイヤーへ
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
```

**UI特徴:**
- 2列グリッドでプレイヤーカードを表示
- 選択中のカードは `ring-4 ring-primary` でハイライト
- 投票確定後は緑色のAlert表示

**画面遷移:**
- 全員投票完了後: `router.push("/result")`

---

### 7. 結果発表ページ (`app/result/page.tsx`) ⭐新規実装

**使用コンポーネント:**
- `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`
- `Alert`, `AlertTitle`, `AlertDescription`
- `Button`

**主要な機能:**
- 投票結果の集計
- 勝敗判定
- 役職の公開
- 投票分布の表示
- ゲーム統計

**状態管理:**
- ローカルステート:
  - `result` (計算されたゲーム結果)
- Context 更新: `resetGame()`
- Context 関数: `calculateResult()`

**結果計算ロジック:**
```typescript
const calculateResult = (): GameResult => {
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
    count
  }))

  return {
    insiderRevealed,
    insiderId,
    mostVotedPlayerId,
    mostVotedCount,
    voteDistribution
  }
}
```

**表示内容:**
1. **勝敗判定Alert**
   - 庶民の勝利: 緑色 (`bg-green-50 border-green-300`)
   - インサイダーの勝利: 赤色 (`bg-red-50 border-red-300`)

2. **投票結果**
   - 得票数の降順でソート
   - 最多得票者は黄色背景 (`bg-amber-100 border-2 border-amber-400`)
   - 役職バッジ（インサイダー、マスター）

3. **役職公開**
   - 全プレイヤーの役職を表示
   - 色分けバッジ（マスター: 黄色、インサイダー: 赤、庶民: 青）

4. **お題の表示**
   - 今回のお題を大きく表示

5. **ゲーム統計**
   - 総投票数
   - 最多得票数
   - インサイダーの結果

**重要な実装変更（名前保持機能）:**
```typescript
const handlePlayAgain = () => {
  resetGame()  // ⭐名前を保持してリセット
  assignRoles()  // 役職を再割り当て
  setGamePhase("roles")
  router.push("/roles")  // 名前入力をスキップ
}

const handleNewGame = () => {
  resetGame()  // 完全リセット
  router.push("/")  // トップから開始
}
```

**画面遷移:**
- 「同じメンバーでもう一度遊ぶ」: `resetGame()` → `assignRoles()` → `router.push("/roles")` ⭐
- 「メンバーを変更して新しいゲーム」: `resetGame()` → `router.push("/")`

## Zustand への移行準備

現在は Context API を使用していますが、Phase 2 で Zustand に移行予定です。

Context 内のロジックは関数化されており、Zustand のストアに簡単に移行できます。

### 移行例

```typescript
// zustand/gameStore.ts
import { create } from 'zustand'
import { GameState, Vote, GameResult } from '@/types/game'

interface GameStore extends GameState {
  setPlayerCount: (count: number) => void
  assignRoles: () => void
  castVote: (voterId: number, targetId: number) => void
  calculateResult: () => GameResult
  resetGame: () => void
}

export const useGameStore = create<GameStore>((set, get) => ({
  // 初期状態
  playerCount: 0,
  players: [],
  topic: "",
  currentVoter: 0,
  votes: [],
  gamePhase: "setup",

  // アクション
  setPlayerCount: (count) => set({ playerCount: count }),
  // ... 他の関数をここに移動
}))
```

## ライセンス

MIT

## 開発者向けメモ

- TypeScript の厳格モードを有効化
- ESLint でコード品質を保証
- shadcn/ui コンポーネントをカスタマイズ可能
- Tailwind CSS のユーティリティクラスで柔軟にスタイリング
