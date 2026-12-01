import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';
import styles from './LoadingPlaceholder.module.less';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class LoadingPlaceholder extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<div className={styles.wrapper}>
				<div className={styles.title}>...</div>
				<div className={styles.image_wrapper}>
					<div className={styles.image} />
					<div className={styles.category_wrapper}>[.....]</div>
				</div>
				<div className={styles.button}>
					{_g.lang('view_project')}
					<div className={styles.mask} />
				</div>
				<div className={styles.content}>[....]</div>
			</div>
		);
	}
}

LoadingPlaceholder.propTypes = propTypes;

LoadingPlaceholder.defaultProps = defaultProps;

export default WithUi(uiProps)(LoadingPlaceholder);
