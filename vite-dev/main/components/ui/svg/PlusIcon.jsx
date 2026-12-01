import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from '../../../pages/home/components/our_members/member/Member.module.less';

import WithUi from 'hoc/store/ui';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class PlusIcon extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width="24"
				height="24"
				viewBox="0 0 24 24"
				fill="none"
				className={styles.plusIcon}>
				<path
					d="M19 11H13V5H11V11H5V13H11V19H13V13H19V11Z"
					fill="currentColor"
				/>
			</svg>
		);
	}
}

PlusIcon.propTypes = propTypes;

PlusIcon.defaultProps = defaultProps;

export default WithUi(uiProps)(PlusIcon);
