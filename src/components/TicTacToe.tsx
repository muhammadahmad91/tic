"use client"

import { useEffect, useState } from "react"
import type { Player } from "@/types"
import { checkWinner, getAIMove } from "@/lib/gameLogic"
export default function TicTacToe() {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(""))
  const [turn, setTurn] = useState<Player>("X") // X = user, O = AI
  const [winner, setWinner] = useState<Player | "Draw" | null>(null)
  const [aiThinking, setAiThinking] = useState(false)

  const handleUserClick = (index: number) => {
    if (board[index] || winner || turn !== "X") return

    const newBoard = [...board]
    newBoard[index] = "X"

    setBoard(newBoard)

    const result = checkWinner(newBoard)
    if (result) {
      setWinner(result)
      return
    }

    setTurn("O")
    setAiThinking(true)
  }

  /* 🤖 AI TURN AUTO PLAY */
  useEffect(() => {
    if (turn !== "O" || winner) return

    const timer = setTimeout(() => {
      const aiMove = getAIMove(board)

      const newBoard = [...board]
      newBoard[aiMove] = "O"

      setBoard(newBoard)

      const result = checkWinner(newBoard)
      if (result) {
        setWinner(result)
      } else {
        setTurn("X")
      }

      setAiThinking(false)
    }, 600) // small delay = realistic AI

    return () => clearTimeout(timer)
  }, [turn, board, winner])

  const reset = () => {
    setBoard(Array(9).fill(""))
    setTurn("X")
    setWinner(null)
    setAiThinking(false)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white">

      <h1 className="text-4xl font-bold mb-4">Tic Tac Toe 🤖</h1>

      <p className="mb-4 text-gray-400">
        You = X | AI = O
      </p>

      {aiThinking && (
        <p className="mb-3 text-yellow-400">AI is thinking...</p>
      )}

      <div className="grid grid-cols-3 gap-3">
        {board.map((cell, i) => (
          <button
            key={i}
            onClick={() => handleUserClick(i)}
            className="w-20 h-20 bg-zinc-900 text-3xl font-bold rounded-xl"
          >
            {cell}
          </button>
        ))}
      </div>

      <p className="mt-6 text-xl">
        {winner
          ? winner === "Draw"
            ? "Game Draw"
            : `Winner: ${winner}`
          : `Turn: ${turn}`}
      </p>

      <button
        onClick={reset}
        className="mt-4 px-5 py-2 bg-white text-black rounded-xl"
      >
        Restart
      </button>
    </div>
  )
}