import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from '../../../pages/home/components/our_members/member_popup/MemberPopup.module.less';

import WithUi from 'hoc/store/ui';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class ClosePopup extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width="36"
				height="36"
				viewBox="0 0 36 36"
				fill="none"
				className={styles.close}>
				<path
					d="M24.288 9.15234L17.9235 15.5153L11.5605 9.15234L9.43945 11.2733L15.8025 17.6363L9.43945 23.9993L11.5605 26.1203L17.9235 19.7573L24.288 26.1203L26.409 23.9993L20.046 17.6363L26.409 11.2733L24.288 9.15234Z"
					fill="currentColor"
				/>
			</svg>
		);
	}
}

ClosePopup.propTypes = propTypes;

ClosePopup.defaultProps = defaultProps;

export default WithUi(uiProps)(ClosePopup);
