import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import Title from 'ui/common/title';
import Card from 'ui/common/card';
import Table from './components/table';

const propTypes = {};

const defaultProps = {};

const config = {
	tableName: 'dt_newsletter',
	search: 'administration/newsletter/search',
};

class NewsletterPage extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<Card>
				<Title>Klientu ziņas</Title>
				<Table {...config} />
			</Card>
		);
	}
}

NewsletterPage.propTypes = propTypes;

NewsletterPage.defaultProps = defaultProps;

export default NewsletterPage;
