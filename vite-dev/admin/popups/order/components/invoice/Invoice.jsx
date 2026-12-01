import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import styles from './Invoice.module.less';
// import getMainUrl from 'helpers/getMainUrl';

const propTypes = {
	id: PropTypes.number.isRequired,
};

const defaultProps = {};

class Invoice extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		// const { id, order } = this.props;
		// console.log(id);

		// const url = getMainUrl() + 'administration/orders/invoice_view_pdf/' + id;

		// console.log(url);

		return (
			<div className={styles['wrapper']}>
				<iframe
					className={styles['item']}
					// key={url}
					// src={url}
					frameBorder="0"
					allowFullScreen={true}
				/>
			</div>
		);
	}
}

Invoice.propTypes = propTypes;

Invoice.defaultProps = defaultProps;

export default Invoice;
