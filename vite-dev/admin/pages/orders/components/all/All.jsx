import React, { Fragment, PureComponent as Component } from 'react';

import Table from '../table';

const propTypes = {};

const defaultProps = {};

const config = {
	popupName: 'order',
	tableName: 'dt_orders',
	action: 'administration/orders/actions',
	search: 'administration/orders/search',
};

class All extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<Fragment>
				<Table {...config} />
			</Fragment>
		);
	}
}

All.propTypes = propTypes;

All.defaultProps = defaultProps;

export default All;
