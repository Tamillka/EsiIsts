import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import DataTable from 'ui/tables/data_table';
import Input from 'ui/inputs/input';
import Select from 'ui/inputs/select';
import DateTimePicker from 'ui/inputs/datetime_picker';
import Button from 'ui/controls/button';

import orderStatuses from 'admin/components/common/order_statuses';

const propTypes = {
	popupName: PropTypes.string.isRequired,
	tableName: PropTypes.string.isRequired,
	search: PropTypes.string.isRequired,
	onlyWithPaymentTerm: PropTypes.bool,
};

const defaultProps = {};

const syncWithUrl = true;
const resultsPerPage = 10;
const order = { id: 'desc' };

class Table extends Component {
	constructor(props) {
		super(props);
	}

	getColumns = () => {
		//<editor-fold defaultstate="collapsed" desc="getColumns">

		const columns = [];

		columns.push({
			name: 'id',
			title: 'ID',
			isHidable: false,
		});

		columns.push({
			name: 'order_number',
			title: 'Numurs',
		});

		columns.push({
			name: 'created_at',
			title: 'Datums',
		});

		columns.push({
			name: 'order_status',
			title: 'Statuss',
		});

		columns.push({
			name: 'payment_method',
			title: 'Apmaksas veids',
		});

		// columns.push({
		// 	name: 'payment_frequency',
		// 	title: 'Ziedojuma Veids',
		// });

		columns.push({
			name: 'contact_data',
			title: 'Klients',
		});

		columns.push({
			name: 'total',
			title: 'Summa',
		});

		columns.push({
			name: 'action',
			title: 'Darbība',
			isHidable: false,
			sortable: false,
			style: {
				width: '185px',
			},
		});

		return columns;
		//</editor-fold>
	};

	getFilters = () => {
		//<editor-fold defaultstate="collapsed" desc="getFilters">

		const filters = [];

		filters.push({
			label: 'ID',
			name: 'id',
			component: Input,
			componentProps: {
				placeholder: 'ID',
				clearable: true,
			},
		});

		filters.push({
			label: 'Numurs',
			name: 'order_number',
			component: Input,
			componentProps: {
				placeholder: 'Numurs',
				clearable: true,
			},
		});

		filters.push({
			label: 'Datums no',
			name: 'date_from',
			component: DateTimePicker,
			componentProps: {
				placeholder: 'Datums no',
				timeFormat: false,
				clearable: true,
			},
		});

		filters.push({
			label: 'Datums līdz',
			name: 'date_to',
			component: DateTimePicker,
			componentProps: {
				placeholder: 'Datums līdz',
				timeFormat: false,
				clearable: true,
			},
		});

		filters.push({
			label: 'Statuss',
			name: 'status_select',
			component: Select,
			componentProps: {
				placeholder: 'Statuss',
				clearable: true,
				options: orderStatuses,
			},
		});

		return filters;
		//</editor-fold>
	};

	getColumnRenderers = () => {
		//<editor-fold defaultstate="collapsed" desc="getColumnRenderers">
		const { popupName } = this.props;
		const columnRenderers = {};

		columnRenderers.date = ({ cell }) => {
			return <span className="no-wrap">{cell}</span>;
		};

		columnRenderers.payment_method = ({ cell }) => {
			return <span className="no-wrap">{_g.lang(cell)}</span>;
		};

		columnRenderers.payment_frequency = ({ cell }) => {
			return <span className="no-wrap">cell</span>;
		};

		columnRenderers.order_status = ({ cell }) => {
			const style = {};
			let title = '';

			if (cell === 'created') {
				style.color = '#525252fc ';
				title = 'Jauns';
			} else if (cell === 'sent') {
				style.color = '#0163fffc';
				title = 'Nosūtīts';
			} else if (cell === 'paid') {
				style.color = '#0c4c12';
				title = 'Apmaksāts';
			} else if (cell === 'failed') {
				style.color = ' #dca334';
				title = 'Maksājums neizdevās';
			} else if (cell === 'completed') {
				style.color = 'green';
				title = 'Pabeigts';
			} else if (cell === 'canceled') {
				style.color = 'red';
				title = 'Atcelts';
			} else if (cell === 'declined') {
				style.color = 'red';
				title = 'Noraidīts';
			}

			return <span style={style}>{title}</span>;
		};

		columnRenderers.customer_type = ({ cell }) => {
			if (cell === 'individual') {
				return 'Privātpersona';
			} else {
				return 'Uzņēmums';
			}
		};

		columnRenderers.contact_data = ({ cell }) => {
			const data = JSON.parse(cell);
			return (
				<span>
					{data['name']} {data['surname']}
				</span>
			);
		};

		columnRenderers.action = ({ id }) => {
			return (
				<div>
					{/* <Link to={`/administration/orders/print/${id}`} target="_blank">
						<Button
							theme="success"
							title="Drukāt"
							style={{ marginRight: '10px' }}
						/>
					</Link> */}

					<Button
						onClick={() => {
							openPopup({
								name: popupName,
								data: {
									id: id,
									tab: 'view',
								},
							});
						}}
						title="Apskatīt"
					/>
				</div>
			);
		};

		return columnRenderers;
		//</editor-fold>
	};

	render() {
		const { tableName, search, onlyWithPaymentTerm } = this.props;

		const extra = {};
		if (onlyWithPaymentTerm) {
			extra.extraData = {
				only_with_payment_term: 1,
			};
		}

		return (
			<DataTable
				id={tableName}
				url={search}
				syncWithUrl={syncWithUrl}
				resultsPerPage={resultsPerPage}
				order={order}
				columns={this.getColumns()}
				filters={this.getFilters()}
				columnRenderers={this.getColumnRenderers()}
				preventColumnsCollapse={true}
				{...extra}
			/>
		);
	}
}

Table.propTypes = propTypes;

Table.defaultProps = defaultProps;

export default Table;
