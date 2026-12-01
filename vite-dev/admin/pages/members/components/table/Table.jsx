import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import { format } from 'date-fns';
import { get } from 'lodash-es';
import DataTable from 'ui/tables/data_table';
import Input from 'ui/inputs/input';
import DateTimePicker from 'ui/inputs/datetime_picker';
import Link from 'core/navigation/link';
import ActionsMenu from 'ui/tables/data_table/extra/actions_menu';

const propTypes = {
	popupName: PropTypes.string.isRequired,
	tableName: PropTypes.string.isRequired,
	search: PropTypes.string.isRequired,
	lang: PropTypes.string,
};

const defaultProps = { lang: 'lv' };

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
			name: 'name',
			title: 'Vārds',
		});
		columns.push({
			name: 'surname',
			title: 'Uzvārds',
		});
		columns.push({
			name: 'profession',
			title: 'Speciālitāte',
		});
		columns.push({
			name: 'quote',
			title: 'Citāts',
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
			label: 'Vārds',
			name: 'name',
			component: Input,
			componentProps: { placeholder: 'Vārds', clearable: true },
		});
		filters.push({
			label: 'Uzvārds',
			name: 'surname',
			component: Input,
			componentProps: { placeholder: 'Uzvārds', clearable: true },
		});
		filters.push({
			label: 'Speciālitāte',
			name: 'profession',
			component: Input,
			componentProps: { placeholder: 'Speciālitāte', clearable: true },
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
		const { popupName, lang } = this.props;
		const columnRenderers = {};

		columnRenderers.profession = ({ row }) => {
			let parsed = {};
			try {
				parsed = JSON.parse(row.value);
			} catch (e) {
				parsed = {};
			}

			const profession = get(parsed, `value.profession_${lang}`, '');
			return <span>{profession}</span>;
		};

		columnRenderers.quote = ({ row }) => {
			let parsed = {};
			try {
				parsed = JSON.parse(row.value);
			} catch (e) {
				parsed = {};
			}

			const quote = get(parsed, `value.quote_${lang}`, '');
			return <span>{quote}</span>;
		};

		columnRenderers.created_at = ({ cell }) => (
			<span className="no-wrap">{format(new Date(cell), 'dd.MM.yyyy')}</span>
		);
		columnRenderers.updated_at = ({ cell }) => (
			<span className="no-wrap">{format(new Date(cell), 'dd.MM.yyyy')}</span>
		);

		columnRenderers.name = ({ cell, id }) => (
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
						title: 'Attēls',
						icon: {
							provider: 'icomoon',
							name: 'image2',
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
