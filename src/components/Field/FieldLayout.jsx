import React, { Component } from 'react'

export default class FieldLayout extends Component {
	render() {
		const { field, onCellClick } = this.props
		return (
			<div className="grid grid-cols-3 gap-2 mb-6 w-64 mx-auto">
				{field.map((cell, index) => (
					<button
						key={index}
						className="w-20 h-20 bg-blue-100 border-2 border-blue-300 rounded-lg text-3xl font-bold flex items-center justify-center hover:bg-blue-200 disabled:bg-gray-100 disabled:border-gray-300 disabled:cursor-not-allowed"
						onClick={() => onCellClick(index)}
						disabled={cell !== ''}
					>
						{cell === '' ? ' ' : cell}
					</button>
				))}
			</div>
		)
	}
}
