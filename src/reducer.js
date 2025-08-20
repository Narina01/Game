import { MAKE_MOVE, RESTART_GAME } from './actions'

const initialState = {
	currentPlayer: 'X',
	isGameEnded: false,
	isDraw: false,
	field: ['', '', '', '', '', '', '', '', ''],
}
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

export const reducer = (state = initialState, { type, payload }) => {
	switch (type) {
		case MAKE_MOVE:
			if (state.field[payload] != '' || state.isGameEnded) {
				return state
			}
			const newField = [...state.field]
			newField[payload] = state.currentPlayer

			const isWin = WIN_PATTERNS.some((pattern) =>
				pattern.every((index) => newField[index] === state.currentPlayer),
			)

			const isDraw = !isWin && newField.every((cell) => cell !== '')

			return {
				...state,
				field: newField,
				currentPlayer:
					isWin || isDraw ? state.currentPlayer : state.currentPlayer === 'X' ? '0' : 'X',
				isGameEnded: isWin,
				isDraw: isDraw,
			}

		case RESTART_GAME:
			return initialState

		default:
			return state
	}
}
