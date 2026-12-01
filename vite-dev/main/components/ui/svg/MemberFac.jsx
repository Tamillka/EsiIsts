import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from '../../../pages/home/components/our_members/member/Member.module.less';
import WithUi from 'hoc/store/ui';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class MemberFac extends Component {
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
				className={styles.icon}>
				<path
					d="M10.5231 19.4668H13.4478V12.155H15.4719L15.6894 9.70588H13.4478V8.3346C13.4478 7.75775 13.5642 7.53004 14.1208 7.53004H15.6996V5H13.6755C11.4997 5 10.518 5.96141 10.518 7.79316V9.74636H9V12.2258H10.518L10.5231 19.4668Z"
					fill="currentColor"
				/>
			</svg>
		);
	}
}

MemberFac.propTypes = propTypes;

MemberFac.defaultProps = defaultProps;

export default WithUi(uiProps)(MemberFac);
