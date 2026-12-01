import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import WithUi from 'hoc/store/ui';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class FacebookBlack extends Component {
	constructor(props) {
		super(props);
		this.state = {
			hovered: false,
		};
	}

	handleMouseEnter = () => {
		this.setState({ hovered: true });
	};

	handleMouseLeave = () => {
		this.setState({ hovered: false });
	};

	render() {
		const { hovered } = this.state;

		return (
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width="37"
				height="36"
				viewBox="0 0 37 36"
				fill="none"
				style={{
					color: hovered ? '#ff8166' : '#182223',
				}}
				onMouseEnter={this.handleMouseEnter}
				onMouseLeave={this.handleMouseLeave}>
				<path
					d="M15.7558 28.8655H20.1429V17.8977H23.179L23.5053 14.2241H20.1429V12.1672C20.1429 11.3019 20.3175 10.9604 21.1524 10.9604H23.5205V7.16528H20.4845C17.2207 7.16528 15.7482 8.6074 15.7482 11.355V14.2848H13.4712V18.004H15.7482L15.7558 28.8655Z"
					fill="currentColor"
				/>
			</svg>
		);
	}
}

FacebookBlack.propTypes = propTypes;

FacebookBlack.defaultProps = defaultProps;

export default WithUi(uiProps)(FacebookBlack);
