import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import Title from 'ui/common/title';
import Card from 'ui/common/card';
import AddButton from './components/add_button';
import Table from './components/table';

const propTypes = {};

const defaultProps = {};

const config = {
	title: 'Pievienot jaunu piedāvājumu',
	popupName: 'offers',
	tableName: 'dt_offers',
	action: 'administration/offers/actions',
	search: 'administration/offers/search',
};

class OffersPage extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<Card>
				<Title>Piedāvājumi</Title>
				<AddButton {...config} />
				<Table {...config} />
			</Card>
		);
	}
}

OffersPage.propTypes = propTypes;

OffersPage.defaultProps = defaultProps;

export default OffersPage;
