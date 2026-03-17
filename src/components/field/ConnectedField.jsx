// src/components/field/ConnectedField.jsx
import { Component } from 'react';
import { connect } from 'react-redux';
import { FieldLayout } from './fieldLayout.jsx';
import { makeMove } from '../../actions.js';
import {
	getField,
	getIsGameEnded,
	getIsDraw,
	getCurrentPlayer
} from '../../selectors.js';

class ConnectedFieldContainer extends Component {
	handleCellClick = (index) => {
		const { isGameEnded, isDraw, field, currentPlayer, dispatch } = this.props;

		if (isGameEnded || isDraw || field[index] !== '') {
			return;
		}

		dispatch(makeMove(index, currentPlayer));
	};

	render() {
		const { field, isGameEnded, isDraw } = this.props;

		return (
			<FieldLayout
				field={field}
				isGameEnded={isGameEnded}
				isDraw={isDraw}
				onCellClick={this.handleCellClick}
			/>
		);
	}
}

const mapStateToProps = (state) => ({
	field: getField(state),
	isGameEnded: getIsGameEnded(state),
	isDraw: getIsDraw(state),
	currentPlayer: getCurrentPlayer(state)
});

export const ConnectedField = connect(mapStateToProps)(ConnectedFieldContainer);

