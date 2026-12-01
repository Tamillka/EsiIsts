import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from '../../../pages/home/components/our_members/member/Member.module.less';
import WithUi from 'hoc/store/ui';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class MemberLinked extends Component {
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
					d="M8.7223 10.0127H6.23779V18.0329H8.7223V10.0127Z"
					fill="currentColor"
				/>
				<path
					d="M7.46743 8.96521C7.85842 8.96254 8.23242 8.80499 8.50747 8.52709C8.78252 8.2492 8.93621 7.8736 8.93486 7.4826C8.93621 7.0916 8.78252 6.71602 8.50747 6.43812C8.23242 6.16022 7.85842 6.00268 7.46743 6C7.07644 6.00268 6.70245 6.16022 6.4274 6.43812C6.15235 6.71602 5.99866 7.0916 6.00001 7.4826C5.99866 7.8736 6.15235 8.2492 6.4274 8.52709C6.70245 8.80499 7.07644 8.96254 7.46743 8.96521Z"
					fill="currentColor"
				/>
				<path
					d="M12.6893 13.8229C12.6893 12.6996 13.1953 12.0266 14.2073 12.0266C15.2193 12.0266 15.5583 12.6692 15.5583 13.8229V18.038H18.0327V12.9779C18.0327 10.8273 16.8132 9.79003 15.1131 9.79003C14.6298 9.78377 14.1532 9.90256 13.7294 10.1348C13.3056 10.3671 12.949 10.705 12.6943 11.1158V10.0329H10.311V18.0582H12.6943L12.6893 13.8229Z"
					fill="currentColor"
				/>
			</svg>
		);
	}
}

MemberLinked.propTypes = propTypes;

MemberLinked.defaultProps = defaultProps;

export default WithUi(uiProps)(MemberLinked);
