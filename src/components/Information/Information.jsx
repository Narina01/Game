import InformationLayout from './InformationLayout'
import React, { Component } from 'react'

export default class Information extends Component { 
	render() {
		const { currentPlayer, isGameEnded, isDraw } = this.props
		return (
		<InformationLayout
			currentPlayer={currentPlayer}
			isGameEnded={isGameEnded}
			isDraw={isDraw}
		/>
	)
	}
 } 

