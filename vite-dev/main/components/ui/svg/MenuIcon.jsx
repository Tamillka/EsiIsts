import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import WithUi from 'hoc/store/ui';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class MenuIcon extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width="32"
				height="32"
				viewBox="0 0 32 32"
				fill="none">
				<path
					d="M5.33334 8H26.6667V10.6667H5.33334V8ZM10.6667 14.6667H26.6667V17.3333H10.6667V14.6667ZM17.3333 21.3333H26.6667V24H17.3333V21.3333Z"
					fill="currentColor"
				/>
			</svg>
		);
	}
}

MenuIcon.propTypes = propTypes;

MenuIcon.defaultProps = defaultProps;

export default WithUi(uiProps)(MenuIcon);
