import { Component } from 'react'

export default class InformationLayout extends Component {
	render() {
		const { currentPlayer, isGameEnded, isDraw } = this.props
		const status = isDraw
			? 'Ничья'
			: isGameEnded
				? `Победа: ${currentPlayer}`
				: `Ходит: ${currentPlayer}`

		return (
			<div className="text-2xl font-bold mb-6 p-4 bg-gray-100 rounded-lg">{status}</div>
		)
	}
}
