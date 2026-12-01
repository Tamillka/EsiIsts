import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import Card from 'ui/common/card';
import Title from 'ui/common/title';
import Tabs from 'ui/controls/tabs';
import FooterJs from './components/footer_js';
import Requisites from './components/company_requisites/components/requisites';
import SentEmail from './components/sent_email';
const propTypes = {};

const defaultProps = {};

class SettingsPage extends Component {
	constructor(props) {
		super(props);
	}

	renderContent = () => {
		//<editor-fold defaultstate="collapsed" desc="renderContent">
		const items = [];

		items.push({
			name: 'footer_js',
			title: 'Footer js',
			icon: {
				provider: 'icomoon',
				name: 'file-xml',
			},
			content: <FooterJs />,
		});

		items.push({
			name: 'sent_email',
			title: 'Pasūtijuma nosūtīšanas epasts',
			icon: {
				provider: 'icomoon',
				name: 'file-xml',
			},
			content: <SentEmail />,
		});

		items.push({
			name: 'company_requisites',
			title: 'Rekvizīti',
			icon: {
				provider: 'icomoon',
				name: 'file-xml',
			},
			content: <Requisites />,
		});

		return <Tabs lazyLoad={true} inUrl={true} urlKey="section" items={items} />;
		//</editor-fold>
	};

	render() {
		return (
			<Card>
				<Title>Settings</Title>
				{this.renderContent()}
			</Card>
		);
	}
}

SettingsPage.propTypes = propTypes;

SettingsPage.defaultProps = defaultProps;

export default SettingsPage;
