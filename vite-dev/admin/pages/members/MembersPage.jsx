import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import Title from 'ui/common/title';
import Card from 'ui/common/card';
import AddButton from './components/add_button';
import Table from './components/table';

const propTypes = {};

const defaultProps = {};

class MembersPage extends Component {
	render() {
		const lang = uiStore.get('language', 'lv');

		const config = {
			title: 'Pievienot jaunu dalībnieku',
			popupName: 'members',
			tableName: 'dt_members',
			action: 'administration/members/actions',
			search: 'administration/members/search',
			lang,
		};

		return (
			<Card>
				<Title>Dalībnieki</Title>
				<AddButton {...config} />
				<Table {...config} />
			</Card>
		);
	}
}
MembersPage.propTypes = propTypes;

MembersPage.defaultProps = defaultProps;

export default MembersPage;
