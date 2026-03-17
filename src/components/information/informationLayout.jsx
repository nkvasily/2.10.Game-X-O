// src/components/information/InformationLayout.jsx
import { Component } from 'react';

export class InformationLayout extends Component {
	render() {
		const { status } = this.props;
		return (
			<div className="text-center mb-4">
				<h2 className="text-2xl font-semibold text-indigo-500 m-0">
					{status}
				</h2>
			</div>
		);
	}
}
