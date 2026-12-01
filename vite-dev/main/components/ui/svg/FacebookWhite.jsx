import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import WithUi from 'hoc/store/ui';
import styles from '../../../pages/home/components/main_hero/Hero.module.less';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class FacebookWhite extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width="36"
				height="37"
				viewBox="0 0 36 37"
				fill="none"
				className={styles.icon}>
				<path
					d="M15.2558 29.3655H19.6429V18.3977H22.679L23.0053 14.7241H19.6429V12.6672C19.6429 11.8019 19.8175 11.4604 20.6524 11.4604H23.0205V7.66528H19.9845C16.7207 7.66528 15.2482 9.1074 15.2482 11.855V14.7848H12.9712V18.504H15.2482L15.2558 29.3655Z"
					fill="currentColor"
				/>
			</svg>
		);
	}
}

FacebookWhite.propTypes = propTypes;

FacebookWhite.defaultProps = defaultProps;

export default WithUi(uiProps)(FacebookWhite);
