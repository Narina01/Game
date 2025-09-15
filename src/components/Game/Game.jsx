import GameLayout from './GameLayout'
import Information from '../Information/Information'
import Field from '../Field/Field'
import { makeMove, restartGame } from '../../actions'
import React, { Component } from 'react'
import { connect } from 'react-redux'

class Game extends Component {
	handleCellClick = (index) => {
		this.props.makeMove(index)
	}
	handleRestart = () => {
		this.props.restartGame()
	}

	render() {
		const { gameState } = this.props

		return (
			<GameLayout
				information={
					<Information
						currentPlayer={gameState.currentPlayer}
						isGameEnded={gameState.isGameEnded}
						isDraw={gameState.isDraw}
					/>
				}
				field={<Field field={gameState.field} onCellClick={this.handleCellClick} />}
				onRestart={this.handleRestart}
			/>
		)
	}
}

const mapStateToProps = (state) => ({
	gameState: state,
})

const mapDispatchToProps = {
	makeMove,
	restartGame,
}

export default connect(mapStateToProps, mapDispatchToProps)(Game)
