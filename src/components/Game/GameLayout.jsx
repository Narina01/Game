import PropTypes from 'prop-types'
import React, { Component } from 'react'

export default class GameLayout extends Component {
	render() {
		const { information, field, onRestart } = this.props
		return (
			<div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
				<div className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-8">
					<h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
						Крестики-Нолики
					</h1>
					{information}
					{field}
					<button
						onClick={onRestart}
						className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition duration-200"
					>
						Начать заново
					</button>
				</div>
			</div>
		)
	}
}
GameLayout.propTypes = {
	information: PropTypes.node.isRequired,
	field: PropTypes.node.isRequired,
	onRestart: PropTypes.func.isRequired,
}
