import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from './Hero.module.less';
import WithUi from 'hoc/store/ui';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class Hero extends Component {
	render() {
		return (
			<div
				className={styles.wrapper}
				style={{ backgroundImage: 'url(/img/ui/media/bg_about.jpg)' }}>
				<div className={styles.overlay} />
				<div className={styles.content}>
					<div className={styles.heading}>Par mums</div>
				</div>
			</div>
		);
	}
}

Hero.propTypes = propTypes;

Hero.defaultProps = defaultProps;

export default WithUi(uiProps)(Hero);
