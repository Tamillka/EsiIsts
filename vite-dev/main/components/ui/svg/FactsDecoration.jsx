import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from '../../../pages/home/components/new_facts/Facts.module.less';
import WithUi from 'hoc/store/ui';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class FactsDecoration extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width="49"
				height="72"
				viewBox="0 0 49 72"
				fill="none"
				className={styles.icon}>
				<path d="M19.2451 0L0 72H29.7477L49 0H19.2451Z" fill="#1998FF" />
			</svg>
		);
	}
}

FactsDecoration.propTypes = propTypes;

FactsDecoration.defaultProps = defaultProps;

export default WithUi(uiProps)(FactsDecoration);
