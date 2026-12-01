import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from '../../../pages/home/components/contacts/Contacts.module.less';

import WithUi from 'hoc/store/ui';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class ArrowIcon extends Component {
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
				className={styles.arrow}>
				<path
					d="M21.7378 11.3359L5.98785 2.34621C5.72218 2.19665 5.41725 2.1316 5.11368 2.15971C4.81011 2.18783 4.52232 2.30778 4.28864 2.50358C4.05496 2.69938 3.88649 2.96174 3.80567 3.25571C3.72486 3.54967 3.73554 3.86128 3.83629 4.14902L6.70785 12.6484L3.83629 21.1487C3.75637 21.3749 3.73187 21.617 3.76485 21.8546C3.79782 22.0922 3.88731 22.3184 4.0258 22.5143C4.16428 22.7102 4.34773 22.87 4.56075 22.9803C4.77377 23.0907 5.01014 23.1483 5.25004 23.1484C5.51066 23.1479 5.76674 23.08 5.99347 22.9515L21.736 13.9468C21.9682 13.8168 22.1616 13.6272 22.2964 13.3977C22.4311 13.1682 22.5024 12.907 22.5029 12.6409C22.5034 12.3747 22.433 12.1132 22.2991 11.8832C22.1651 11.6533 21.9724 11.463 21.7407 11.3321L21.7378 11.3359ZM5.25004 21.6484C5.25044 21.6447 5.25044 21.6409 5.25004 21.6371L8.03816 13.3984H13.5C13.6989 13.3984 13.8897 13.3194 14.0304 13.1787C14.171 13.0381 14.25 12.8473 14.25 12.6484C14.25 12.4495 14.171 12.2587 14.0304 12.1181C13.8897 11.9774 13.6989 11.8984 13.5 11.8984H8.03816L5.25566 3.6634C5.25474 3.65809 5.25283 3.653 5.25004 3.6484L21 12.6325L5.25004 21.6484Z"
					fill="currentColor"
				/>
			</svg>
		);
	}
}

ArrowIcon.propTypes = propTypes;

ArrowIcon.defaultProps = defaultProps;

export default WithUi(uiProps)(ArrowIcon);
