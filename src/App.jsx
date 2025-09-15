import { Component } from 'react'
import Game from './components/Game/Game'

export default class App extends Component {
	render() {
		return (
			<div className="min-h-screen bg-gray-100">
				<Game />
			</div>
		)
	}
}
