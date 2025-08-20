import { useEffect, useState } from 'react'
import GameLayout from './GameLayout'
import Information from '../Information/Information'
import Field from '../Field/Field'
import { store } from '../../state'
import { makeMove, restartGame } from '../../actions'

const WIN_PATTERNS = [
	[0, 1, 2],
	[3, 4, 5],
	[6, 7, 8],
	[0, 3, 6],
	[1, 4, 7],
	[2, 5, 8],
	[0, 4, 8],
	[2, 4, 6],
]

export default function Game() {
	const [gameState, setGameState] = useState(store.getState())

	useEffect(() => {
		const unsubscribe = store.subscribe(() => {
			setGameState(store.getState())
		})
		return () => unsubscribe()
	}, [])

	const handleCellClick = (index) => {
		store.dispatch(makeMove(index))
	}

	const handleRestart = () => {
		store.dispatch(restartGame())
	}

	return (
		<GameLayout
			information={
				<Information
					currentPlayer={gameState.currentPlayer}
					isGameEnded={gameState.isGameEnded}
					isDraw={gameState.isDraw}
				/>
			}
			field={<Field field={gameState.field} onCellClick={handleCellClick} />}
			onRestart={handleRestart}
		/>
	)
}
