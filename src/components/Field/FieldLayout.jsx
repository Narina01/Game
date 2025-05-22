import styles from './FieldLayout.module.css'

export default function FieldLayout({ field, onCellClick }) {
	return (
		<div className={styles.field}>
			{field.map((cell, index) => (
				<button
					key={index}
					className={styles.button}
					onClick={() => onCellClick(index)}
					disabled={cell !== ''}
				>
					{cell === '' ? ' ' : cell}
				</button>
			))}
		</div>
	)
}
