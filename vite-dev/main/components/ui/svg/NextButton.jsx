import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import WithUi from 'hoc/store/ui';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class NextButton extends Component {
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
					d="M12 4L10.59 5.41L16.17 11H4V13H16.17L10.59 18.59L12 20L20 12L12 4Z"
					fill={fill}
				/>
			</svg>
		);
	}
}

NextButton.propTypes = propTypes;

NextButton.defaultProps = defaultProps;

export default WithUi(uiProps)(NextButton);
