// src/Game.jsx
import { Component } from 'react';
import { connect } from 'react-redux';
import { ConnectedInformation } from './components/information/ConnectedInformation.jsx';
import { ConnectedField } from './components/field/ConnectedField.jsx';
import { GameLayout } from './components/game/gameLayout.jsx';
import { restartGame } from './actions.js';

class GameContainer extends Component {
	handleRestart = () => {
		this.props.dispatch(restartGame());
	};

	render() {
		return (
			<GameLayout
				information={<ConnectedInformation />}
				field={<ConnectedField />}
				onRestart={this.handleRestart}
			/>
		);
	}
}

export const Game = connect()(GameContainer);
