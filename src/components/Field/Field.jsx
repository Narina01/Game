import React, { Component } from 'react'
import FieldLayout from './FieldLayout'

export default class Field extends Component {
	render() {
		const { field, onCellClick } = this.props
		return <FieldLayout field={field} onCellClick={onCellClick} />
	}
}
