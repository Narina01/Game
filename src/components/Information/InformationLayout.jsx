import styles from './InformationLayout.module.css'

export default function InformationLayout({ currentPlayer, isGameEnded, isDraw }) {
	const status = isDraw
		? 'Ничья'
		: isGameEnded
			? `Победа: ${currentPlayer}`
			: `Ходит: ${currentPlayer}`

	return <div className={styles.statusMessage}>{status}</div>
}
