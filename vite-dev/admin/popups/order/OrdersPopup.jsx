import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';

import AdministrationPopup from 'popups/components/administration';

import Tabs from 'ui/controls/tabs';
import View from './components/view';
import Delete from './components/delete';
// import Invoice from './components/invoice';
import { get, has } from 'lodash-es';

const containerName = 'OrdersAdministration';
const popupName = 'order';
const tableName = 'dt_orders';
const url = 'administration/orders/actions';
const tabsUrlKey = 'order_item_tab';

const doNotHideOnOverlayClickTabs = ['edit'];

export const settings = {
	name: popupName,
	inUrl: true,
	level: 0,
	extraUrlKeys: [tabsUrlKey],
	verticalAlign: 'top',
	//hideOnOverlayClick: false,
	contentWrapStyle: {
		maxWidth: '1024px',
	},
	showCloseControl: false,
	onClose: onClose,
	closeOnEsc: true,
};

function onClose() {
	return true;
}

const propTypes = {
	data: PropTypes.object.isRequired,
	//from ui
	order: PropTypes.object,
};

const defaultProps = {
	//from ui
	order: {},
};

const uiProps = (ownProps) => {
	return {
		[containerName]: {
			data: 'order',
		},
	};
};

class OrdersPopup extends Component {
	constructor(props) {
		super(props);

		this.state = {
			hideOnOverlayClick: false,
			tabsKey: _g.generateShortId(),
			current: 'view',
		};
	}

	/* ========================================================================*
	 *
	 *                     Methods
	 *
	 * ========================================================================*/

	onClose = () => {
		//<editor-fold defaultstate="collapsed" desc="onClose">
		closePopup({ name: settings.name });
		//</editor-fold>
	};

	getTitle = (data) => {
		//<editor-fold defaultstate="collapsed" desc="getTitle">
		const id = get(data, 'item.id', '');
		// console.log(id);

		return `Pasūtījums #${id}`;
		//</editor-fold>
	};

	getRows = (data) => {
		//<editor-fold defaultstate="collapsed" desc="getRows">
		const rows = [];

		const date = get(data, 'item.date', '');

		rows.push('ID: ' + get(data, 'item.id', ''));

		if (!_g.isEmpty(date)) {
			rows.push('Datums: ' + date);
		}

		return rows;
		//</editor-fold>
	};

	onTabChange = ({ current }) => {
		//<editor-fold defaultstate="collapsed" desc="onTabChange">
		let hideOnOverlayClick = true;
		if (_g.inArray(current, doNotHideOnOverlayClickTabs)) {
			hideOnOverlayClick = false;
		}

		if (hideOnOverlayClick !== this.state.hideOnOverlayClick) {
			this.setState({
				hideOnOverlayClick: hideOnOverlayClick,
			});
		}
		if (this.state.current !== current) {
			this.setState({ tabsKey: _g.generateShortId(), current: current });
		}
		//</editor-fold>
	};

	/* ========================================================================*
	 *
	 *                     Renderers
	 *
	 * ========================================================================*/

	renderPopup = (content) => {
		//<editor-fold defaultstate="collapsed" desc="renderPopup">
		const { id } = this.props.data;
		// const { order } = this.props;
		const { hideOnOverlayClick } = this.state;

		return (
			<AdministrationPopup
				name={containerName}
				popupName={settings.name}
				url={url}
				extraData={{
					id: id,
					action: 'get',
				}}
				getTitle={this.getTitle}
				getRows={this.getRows}
				level={settings.level}
				verticalAlign={settings.verticalAlign}
				hideOnOverlayClick={hideOnOverlayClick}
				showCloseControl={settings.showCloseControl}
				contentWrapStyle={settings.contentWrapStyle}>
				{content}
			</AdministrationPopup>
		);
		//</editor-fold>
	};

	renderContent = () => {
		//<editor-fold defaultstate="collapsed" desc="renderContent">
		const { order } = this.props;
		const { id } = this.props.data;
		const items = [];

		const itemData = {
			id: id,
			order: order,
			action: url,
			containerName: containerName,
			popupName: popupName,
			tableName: tableName,
		};

		items.push({
			name: 'view',
			title: 'Apskatīt',
			icon: {
				provider: 'icomoon',
				name: 'file-text',
			},
			content: <View {...itemData} />,
		});

		// items.push({
		// 	name: 'invoice',
		// 	title: 'Reķins',
		// 	icon: {
		// 		provider: 'icomoon',
		// 		name: 'file-pdf',
		// 	},
		// 	content: <Invoice {...itemData} />,
		// });

		items.push({
			name: 'delete',
			title: 'Dzēst',
			icon: {
				provider: 'icomoon',
				name: 'trash',
			},
			content: <Delete {...itemData} />,
		});

		let extra = {};

		if (has(this.props.data, 'tab')) {
			extra.current = this.props.data.tab;
		}

		return (
			<Tabs
				key={this.state.tabsKey}
				inUrl={true}
				urlKey={tabsUrlKey}
				items={items}
				lazyLoad={true}
				onTabChange={this.onTabChange}
				{...extra}
			/>
		);
		//</editor-fold>
	};

	render() {
		const content = this.renderContent();

		return this.renderPopup(content);
	}
}

OrdersPopup.propTypes = propTypes;

OrdersPopup.defaultProps = defaultProps;

OrdersPopup = WithUi(uiProps)(OrdersPopup);

export default OrdersPopup;
