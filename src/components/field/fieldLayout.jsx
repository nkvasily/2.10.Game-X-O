// src/components/field/fieldLayout.jsx
import { Component } from 'react';

export class FieldLayout extends Component {
	render() {
		const { field, onCellClick, isGameEnded, isDraw } = this.props;

		return (
			<div className="grid grid-cols-3 gap-1 w-[300px] h-[300px]">
				{field.map((cell, index) => (
					<button
						key={index}
						className="flex items-center justify-center text-3xl font-bold
                                 bg-gray-800 border-2 border-indigo-500
                                 hover:bg-gray-700 hover:border-indigo-400
                                 disabled:opacity-70 disabled:cursor-not-allowed"
						onClick={() => onCellClick(index)}
						disabled={isGameEnded || isDraw || cell !== ''}
					>
						{cell}
					</button>
				))}
			</div>
		);
	}
}
