import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import Title from 'ui/common/title';
import Card from 'ui/common/card';
import AddButton from './components/add_button';
import Table from './components/table';

const propTypes = {};

const defaultProps = {};

const config = {
	title: 'Pievienot jaunu piedāvājuma kategoriju',
	popupName: 'offers_categories',
	tableName: 'dt_offers_categories',
	action: 'administration/offers_categories/actions',
	search: 'administration/offers_categories/search',
};

class OffersCategoriesPage extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<Card>
				<Title>Piedāvājuma kategorijas</Title>
				<AddButton {...config} />
				<Table {...config} />
			</Card>
		);
	}
}

OffersCategoriesPage.propTypes = propTypes;

OffersCategoriesPage.defaultProps = defaultProps;

export default OffersCategoriesPage;
