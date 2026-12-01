import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import Title from 'ui/common/title';
import Card from 'ui/common/card';
import AddButton from './components/add_button';
import Table from './components/table';

const propTypes = {};

const defaultProps = {};

const config = {
	title: 'Pievienot jaunu blogu',
	popupName: 'blogs',
	tableName: 'dt_blogs',
	action: 'administration/blogs/actions',
	search: 'administration/blogs/search',
};

class BlogsPage extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<Card>
				<Title>Blogi</Title>
				<AddButton {...config} />
				<Table {...config} />
			</Card>
		);
	}
}

BlogsPage.propTypes = propTypes;

BlogsPage.defaultProps = defaultProps;

export default BlogsPage;
