// src/components/information/ConnectedInformation.jsx
import { Component } from 'react';
import { connect } from 'react-redux';
import { InformationLayout } from './informationLayout.jsx';
import { getGameStatus } from '../../selectors.js';

class ConnectedInformationContainer extends Component {
	render() {
		return <InformationLayout status={this.props.status} />;
	}
}

const mapStateToProps = (state) => ({
	status: getGameStatus(state)
});

export const ConnectedInformation = connect(mapStateToProps)(ConnectedInformationContainer);
