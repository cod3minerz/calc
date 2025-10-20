import { useState } from 'react';
import styles from './App.module.css';

function App() {
	const [operand1, setOperand1] = useState('');
	const [operator, setOperator] = useState('');
	const [operand2, setOperand2] = useState('');
	const [isResult, setIsResult] = useState(false);
	const NUMS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
	const display = `${operand1}${operator}${operand2}`;

	const handleClickNum = (num) => {
		setIsResult(false);
		if (!operator) {
			setOperand1((prev) => prev + num);
		} else {
			setOperand2((prev) => prev + num);
		}
	};

	const handleOperatorClick = (oper) => {
		setIsResult(false);
		if (oper === 'C') {
			setOperand1('');
			setOperator('');
			setOperand2('');
		}
		if (!operand1) return;

		if (oper === '+' || oper === '-') {
			setOperator(oper);
		}
	};

	const handleEqualClick = () => {
		if (operand1 && operand2 && operator) {
			let result;
			if (operator === '+') result = Number(operand1) + Number(operand2);
			if (operator === '-') result = Number(operand1) - Number(operand2);
			setOperand1(result.toString());
			setOperator('');
			setOperand2('');
			setIsResult(true);
		}
	};

	return (
		<div className={styles.calculator}>
			<div className={`${styles.display} ${isResult ? styles.result : ''}`}>
				{display || '0'}
			</div>

			<div className={styles.buttons}>
				<div className={styles.nums}>
					{NUMS.map((num) => (
						<button
							key={num}
							className={styles.button}
							onClick={() => handleClickNum(num)}
						>
							{num}
						</button>
					))}
				</div>

				<div className={styles.operations}>
					<button
						className={styles.button + ' ' + styles.operator}
						onClick={() => handleOperatorClick('+')}
					>
						+
					</button>
					<button
						className={styles.button + ' ' + styles.operator}
						onClick={() => handleOperatorClick('-')}
					>
						-
					</button>
					<button
						className={styles.button + ' ' + styles.operator}
						onClick={() => handleOperatorClick('C')}
					>
						C
					</button>
					<button
						className={styles.button + ' ' + styles.operator}
						onClick={handleEqualClick}
					>
						=
					</button>
				</div>
			</div>
		</div>
	);
}

export default App;
