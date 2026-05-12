import type { Player } from "@/types"

export const WIN_CONDITIONS = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
]

export function checkWinner(board: Player[]): Player | "Draw" | null {
  for (const [a,b,c] of WIN_CONDITIONS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a]
    }
  }

  if (!board.includes("")) return "Draw"

  return null
}

/* 🤖 AI MOVE (Smart + fallback random) */
export function getAIMove(board: Player[]): number {
  const empty = board
    .map((v, i) => (v === "" ? i : null))
    .filter(v => v !== null) as number[]

  // 1. Try winning move
  for (const i of empty) {
    const copy = [...board]
    copy[i] = "O"
    if (checkWinner(copy) === "O") return i
  }

  // 2. Block user winning move
  for (const i of empty) {
    const copy = [...board]
    copy[i] = "X"
    if (checkWinner(copy) === "X") return i
  }

  // 3. Random move
  return empty[Math.floor(Math.random() * empty.length)]
}