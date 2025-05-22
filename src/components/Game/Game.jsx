import { useState } from "react"
import GameLayout from './GameLayout'
import Information from "../Information/Information"
import Field from '../Field/Field'

const WIN_PATTERNS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
]

export default function Game() {
const  [currentPlayer, setCurrentPlayer] = useState('X')
const [isGameEnded, setIsGameEnded] = useState(false)
const [isDraw, setIsDraw] = useState(false)
const [field, setField] = useState(
  [
    '','','',
    '','','',
    '','','',
  ])

  const checkWin = (field, player) => {
    return WIN_PATTERNS.some(pattern => 
      pattern.every(index => field[index] === player)
    )
  }

  const handleCellClick = (index) => {
    if (field[index] === '' && !isGameEnded) {
			const newField = [...field]
			newField[index] = currentPlayer
			setField(newField)

			if (checkWin(newField, currentPlayer)) {
				setIsGameEnded(true)
				return
			}

			if (newField.every((cell) => cell !== '')) {
				setIsDraw(true)
				return
			}

			setCurrentPlayer(currentPlayer === 'X' ? '0' : 'X')
		}
  }

  const handleRestart = () => {
    setField(['','','','','','','','',''])
    setCurrentPlayer('X')
    setIsGameEnded(false)
    setIsDraw(false)
  }

  return (
    <GameLayout 
    information={<Information 
      currentPlayer={currentPlayer}
      isGameEnded={isGameEnded}
      isDraw={isDraw}
      />}
      field={<Field field={field} 
      onCellClick={handleCellClick}/>}
      onRestart={handleRestart}
    />
  )
}

