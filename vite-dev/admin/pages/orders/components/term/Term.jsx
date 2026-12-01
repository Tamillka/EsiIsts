import React, { Fragment, PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import Table from '../table';

const propTypes = {};

const defaultProps = {};

const config = {
	popupName: 'order',
	tableName: 'dt_orders',
	action: 'administration/orders/actions',
	search: 'administration/orders/search',
};

class Term extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<Fragment>
				<Table {...config} onlyWithPaymentTerm={true} />
			</Fragment>
		);
	}
}

Term.propTypes = propTypes;

Term.defaultProps = defaultProps;

export default Term;
