import React, { PureComponent as Component } from 'react';

import Card from 'ui/common/card';
import Title from 'ui/common/title';
import Tabs from 'ui/controls/tabs';
import All from './components/all';

const propTypes = {};

const defaultProps = {};

class UsersPage extends Component {
	constructor(props) {
		super(props);
	}
	render() {
		const items = [];

		items.push({
			name: 'all',
			title: 'Visi',
			content: <All />,
		});

		return (
			<Card>
				<Title>Pasūtījumi</Title>
				<Tabs items={items} unmountOnClose={true} />
			</Card>
		);
	}
}

UsersPage.propTypes = propTypes;

UsersPage.defaultProps = defaultProps;

export default UsersPage;
