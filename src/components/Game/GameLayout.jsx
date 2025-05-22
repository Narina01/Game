import PropTypes from 'prop-types'
import styles from './GameLayout.module.css'

export default function GameLayout({ information, field, onRestart }) {
	return (
		<div className={styles.game}>
			{information}
			{field}
			<button onClick={onRestart}>Начать заново</button>
		</div>
	)
}
GameLayout.propTypes = {
	information: PropTypes.node.isRequired,
	field: PropTypes.node.isRequired,
	onRestart: PropTypes.func.isRequired,
}
