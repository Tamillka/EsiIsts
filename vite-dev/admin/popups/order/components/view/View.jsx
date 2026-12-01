import React, { Fragment, PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';

import Form from 'ui/form';
import Field from 'ui/form/field';
import Select from 'ui/inputs/select';
import Link from 'core/navigation/link';
import Title from 'ui/common/title';
import Table from 'ui/tables/table';
import InfoTable from 'ui/tables/info_table';

import formatMoney from 'main/components/helpers/formatMoney';
import orderStatuses from 'admin/components/common/order_statuses';

import styles from './View.module.less';
import { map } from 'lodash-es';

const propTypes = {
	id: PropTypes.number.isRequired,
	action: PropTypes.string.isRequired,
	containerName: PropTypes.string.isRequired,
	popupName: PropTypes.string.isRequired,
	tableName: PropTypes.string.isRequired,

	//from ui
	order: PropTypes.object,
};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {
		[ownProps.containerName]: {
			data: {
				item: 'order',
			},
		},
	};
};

class View extends Component {
	constructor(props) {
		super(props);
	}

	onSuccess = ({ data }) => {
		//<editor-fold defaultstate="collapsed" desc="onSuccess">
		const { tableName, containerName } = this.props;

		ee.trigger(events.datatable.refresh, { id: tableName });

		if (uiStore.get(`${containerName}.mounted`, false)) {
			uiStore.multiSet([
				{
					path: `${containerName}.data.order.order_status`,
					value: data['status'],
				},
				{
					path: `${containerName}.data.order.admin_notes`,
					value: data['admin_notes'],
				},
			]);
		}
		//</editor-fold>
	};

	renderFrom = () => {
		//<editor-fold defaultstate="collapsed" desc="renderFrom">
		const { action, id, order } = this.props;
		// console.log(order);

		const { order_status } = order;

		return (
			<div className="margin-bottom">
				<Form
					action={action}
					extraData={{
						action: 'update',
						id: id,
					}}
					onSuccess={this.onSuccess}
					submit={{
						title: 'Saglabāt',
					}}>
					<Field
						label="Statuss"
						name="order_status"
						component={Select}
						componentProps={{ options: orderStatuses }}
						value={order_status}
					/>
				</Form>
			</div>
		);
		//</editor-fold>
	};

	renderContactInfo = () => {
		//<editor-fold defaultstate="collapsed" desc="renderContactInfo">
		const { contact_data, additional_info, payment_frequency, total } =
			this.props.order;

		console.log(this.props.order);

		const rows = [];

		const paymentFrequencyMap = {
			one_time: 'Vienreizējs',
			monthly: 'Katru Mēnesī',
		};

		//<editor-fold defaultstate="collapsed" desc="person">
		rows.push({
			title: 'Vārds un Uzvārds',
			value: contact_data.name + ' ' + contact_data.surname,
		});

		rows.push({
			title: 'Papildus Info',
			value: additional_info,
		});

		rows.push({
			title: 'maksājumu biežums',
			value: paymentFrequencyMap[payment_frequency] || payment_frequency,
		});

		rows.push({
			title: 'maksājumu apjoms',
			value: total,
		});

		rows.push({
			title: 'Epasts',
			value: contact_data.email,
		});
		//</editor-fold>

		rows.push({
			title: 'Pasūtītāja info',
			value: contact_data,
		});

		return (
			<div className="margin-bottom">
				<InfoTable firstColumnWidth={200} rows={rows} />
			</div>
		);
		//</editor-fold>
	};

	renderOptions = (options) => {
		//<editor-fold defaultstate="collapsed" desc="renderOptions">
		if (_g.isEmpty(options)) {
			return null;
		}

		return (
			<div className={styles['options-wrapper']}>
				<div className={styles['options-inner']}>
					{map(options, this.renderOption)}
				</div>
			</div>
		);
		//</editor-fold>
	};

	renderOption = (row, index) => {
		//<editor-fold defaultstate="collapsed" desc="renderOption">
		const { label, value, price } = row;

		return (
			<div key={index} className={styles['option']}>
				<span>{label}:</span>
				<span> {value}</span>
				{!_g.isEmpty(price) && (
					<span className={styles['option-price']}> {price} €</span>
				)}
			</div>
		);
		//</editor-fold>
	};

	render() {
		return (
			<Fragment>
				{this.renderFrom()}
				{this.renderContactInfo()}
			</Fragment>
		);
	}
}

View.propTypes = propTypes;

View.defaultProps = defaultProps;

View = WithUi(uiProps)(View);

export default View;
