import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import Title from 'ui/common/title';
import Card from 'ui/common/card';
import Table from './components/table';

const propTypes = {};

const defaultProps = {};

const config = {
	tableName: 'dt_submissions',
	search: 'administration/submissions/search',
};

class SubmissionsPage extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<Card>
				<Title>Pieteikumi</Title>
				<Table {...config} />
			</Card>
		);
	}
}

SubmissionsPage.propTypes = propTypes;

SubmissionsPage.defaultProps = defaultProps;

export default SubmissionsPage;
