import { useSelector, useDispatch } from 'react-redux'
import GameLayout from './GameLayout'
import Information from '../Information/Information'
import Field from '../Field/Field'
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
	const gameState = useSelector((state) => state)

	const dispatch = useDispatch()

	const handleCellClick = (index) => {
		dispatch(makeMove(index))
	}

	const handleRestart = () => {
		dispatch(restartGame())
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
