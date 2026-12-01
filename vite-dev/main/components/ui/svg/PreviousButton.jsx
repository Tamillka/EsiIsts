import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import WithUi from 'hoc/store/ui';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class PreviousButton extends Component {
	render() {
		const { fill = 'white', ...rest } = this.props;

		return (
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width="24"
				height="24"
				fill="none"
				{...rest}>
				<path
					d="M20 11H7.83L13.42 5.41L12 4L4 12L12 20L13.41 18.59L7.83 13H20V11Z"
					fill={fill}
				/>
			</svg>
		);
	}
}
PreviousButton.propTypes = propTypes;

PreviousButton.defaultProps = defaultProps;

export default WithUi(uiProps)(PreviousButton);
