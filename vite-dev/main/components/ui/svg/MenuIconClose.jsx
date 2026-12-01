import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import WithUi from 'hoc/store/ui';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class MenuIconClose extends Component {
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
					d="M25.7076 24.2925L17.4138 16L25.7076 7.70751C25.8952 7.51987 26.0006 7.26537 26.0006 7C26.0006 6.73464 25.8952 6.48015 25.7076 6.29251C25.5199 6.10487 25.2654 5.99945 25.0001 5.99945C24.7347 5.99945 24.4802 6.10487 24.2926 6.29251L16.0001 14.5863L7.70757 6.29251C7.51993 6.10487 7.26543 5.99945 7.00007 5.99945C6.7347 5.99945 6.48021 6.10487 6.29257 6.29251C6.10493 6.48015 5.99951 6.73464 5.99951 7C5.99951 7.26537 6.10493 7.51987 6.29257 7.70751L14.5863 16L6.29257 24.2925C6.10493 24.4801 5.99951 24.7346 5.99951 25C5.99951 25.2654 6.10493 25.5199 6.29257 25.7075C6.48021 25.8951 6.7347 26.0006 7.00007 26.0006C7.26543 26.0006 7.51993 25.8951 7.70757 25.7075L16.0001 17.4138L24.2926 25.7075C24.4802 25.8951 24.7347 26.0006 25.0001 26.0006C25.2654 26.0006 25.5199 25.8951 25.7076 25.7075C25.8952 25.5199 26.0006 25.2654 26.0006 25C26.0006 24.7346 25.8952 24.4801 25.7076 24.2925Z"
					fill="currentColor"
				/>
			</svg>
		);
	}
}

MenuIconClose.propTypes = propTypes;

MenuIconClose.defaultProps = defaultProps;

export default WithUi(uiProps)(MenuIconClose);
