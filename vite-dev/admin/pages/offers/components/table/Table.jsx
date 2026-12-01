import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import { format } from 'date-fns';

import DataTable from 'ui/tables/data_table';
import Input from 'ui/inputs/input';
import DateTimePicker from 'ui/inputs/datetime_picker';
import Link from 'core/navigation/link';
import ActionsMenu from 'ui/tables/data_table/extra/actions_menu';

const propTypes = {
	popupName: PropTypes.string.isRequired,
	tableName: PropTypes.string.isRequired,
	search: PropTypes.string.isRequired,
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
			name: 'title',
			title: 'Nosaukums',
		});

		columns.push({
			name: 'category_title',
			title: 'Kategorija',
		});

		columns.push({
			name: 'full_name',
			title: 'Programmas vadītājs',
		});

		columns.push({
			name: 'start_date',
			title: 'Uzsākšanas datums',
		});

		columns.push({
			name: 'end_date',
			title: 'Noslēguma datums',
		});

		columns.push({
			name: 'location',
			title: 'Atrašanās vieta',
		});

		columns.push({
			name: 'price',
			title: 'Cena',
		});

		columns.push({
			name: 'created_at',
			title: 'Izveidots',
		});

		columns.push({
			name: 'updated_at',
			title: 'Atjaunināts',
		});

		columns.push({
			name: 'action',
			title: 'Darbība',
			isHidable: false,
			sortable: false,
			style: { width: '50px' },
		});

		return columns;
		//</editor-fold>
	};

	getFilters = () => {
		//<editor-fold defaultstate="collapsed" desc="getFilters">

		const filters = [];

		filters.push({
			label: 'Nosaukums',
			name: 'title',
			component: Input,
			componentProps: { placeholder: 'Nosaukums', clearable: true },
		});

		filters.push({
			label: 'Izveidots no',
			name: 'date_from',
			component: DateTimePicker,
			componentProps: {
				placeholder: 'Izveidots no',
				timeFormat: false,
				clearable: true,
			},
		});

		filters.push({
			label: 'Izveidots līdz',
			name: 'date_to',
			component: DateTimePicker,
			componentProps: {
				placeholder: 'Izveidots līdz',
				timeFormat: false,
				clearable: true,
			},
		});

		return filters;
		//</editor-fold>
	};

	getColumnRenderers = () => {
		//<editor-fold defaultstate="collapsed" desc="getColumnRenderers">
		const { popupName } = this.props;
		const columnRenderers = {};

		columnRenderers.created_at = ({ cell }) => (
			<span className="no-wrap">{format(new Date(cell), 'dd.MM.yyyy')}</span>
		);

		columnRenderers.updated_at = ({ cell }) => (
			<span className="no-wrap">{format(new Date(cell), 'dd.MM.yyyy')}</span>
		);

		columnRenderers.start_date = ({ cell }) =>
			cell ? (
				<span className="no-wrap">{format(new Date(cell), 'dd.MM.yyyy')}</span>
			) : null;

		columnRenderers.end_date = ({ cell }) =>
			cell ? (
				<span className="no-wrap">{format(new Date(cell), 'dd.MM.yyyy')}</span>
			) : null;

		columnRenderers.title = ({ cell, id }) => (
			<span className="no-wrap">
				<Link
					theme="content"
					onClick={() => {
						openPopup({
							name: popupName,
							data: { id, tab: 'edit' },
						});
					}}>
					{cell}
				</Link>
			</span>
		);

		columnRenderers.action = ({ id }) => (
			<ActionsMenu
				options={[
					{
						title: 'Rediģēt',
						icon: {
							provider: 'icomoon',
							name: 'pencil',
						},
						onClick: () => {
							openPopup({
								name: popupName,
								data: {
									id: id,
									tab: 'edit',
								},
							});
						},
					},
					{
						title: 'Dzēst',
						icon: {
							provider: 'icomoon',
							name: 'trash',
						},
						onClick: () => {
							openPopup({
								name: popupName,
								data: {
									id: id,
									tab: 'delete',
								},
							});
						},
					},
					{
						title: 'Attēli',
						icon: {
							provider: 'icomoon',
							name: 'pencil',
						},
						onClick: () => {
							openPopup({
								name: popupName,
								data: {
									id: id,
									tab: 'media',
								},
							});
						},
					},
				]}
			/>
		);

		return columnRenderers;
		//</editor-fold>
	};

	render() {
		const { tableName, search } = this.props;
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
			/>
		);
	}
}

Table.propTypes = propTypes;
Table.defaultProps = defaultProps;

export default Table;
