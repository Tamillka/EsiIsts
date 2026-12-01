import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from '../../layout/footer/Footer.module.less';
import WithUi from 'hoc/store/ui';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class AteLogo extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<svg
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 268 64"
				fill="none"
				className={styles.logoFooter}>
				<path
					d="M155.746 15.999L160.03 0H73.0714L68.7837 15.999H85.3467L76.4872 49.0689L63.34 0H43.9333L0 63.996H19.4068L30.3901 47.997H59.6403L63.928 63.996H89.0544L101.914 15.999H110.197L97.3379 63.996H142.887L147.175 47.997H118.189L120.332 39.9975H136.895L141.183 23.9985H124.62L126.764 15.999H155.75H155.746ZM41.3734 31.998L51.4288 17.3549L55.3525 31.998H41.3734Z"
					fill="#111111"
				/>
				<path
					d="M178.445 24.0025L180.589 15.999H209.575L213.863 0H168.313L151.167 64H167.73L174.157 40.0015H190.724L195.008 24.0025H178.445Z"
					fill="white"
				/>
				<path
					d="M203.291 24.0025L192.572 64H209.139L219.854 24.0025H203.291Z"
					fill="white"
				/>
				<path
					d="M222.146 0L217.858 15.999H230.282L217.418 64H233.981L246.845 15.999H263.408L267.695 0H222.146Z"
					fill="white"
				/>
			</svg>
		);
	}
}

AteLogo.propTypes = propTypes;

AteLogo.defaultProps = defaultProps;

export default WithUi(uiProps)(AteLogo);
