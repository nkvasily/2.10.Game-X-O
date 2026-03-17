// src/components/game/gameLayout.jsx
import { Component } from 'react';

export class GameLayout extends Component {
	render() {
		const { information, field, onRestart } = this.props;

		return (
			<div className="flex flex-col items-center gap-5 max-w-[400px] mx-auto p-5">
				<h1 className="text-4xl font-bold leading-tight m-0">Крестики-Нолики</h1>
				{information}
				{field}
				<button
					className="bg-indigo-500 text-white font-bold px-4 py-2 rounded-lg
                             hover:bg-indigo-600 transition-colors"
					onClick={onRestart}
				>
					Начать заново
				</button>
			</div>
		);
	}
}
