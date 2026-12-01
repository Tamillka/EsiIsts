import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import { format } from 'date-fns';

import DataTable from 'ui/tables/data_table';
import Input from 'ui/inputs/input';
import DateTimePicker from 'ui/inputs/datetime_picker';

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
			name: 'full_name',
			title: 'Vārds',
		});

		columns.push({
			name: 'title',
			title: 'Piedāvājums',
		});

		columns.push({
			name: 'email',
			title: 'E-pasts',
		});

		columns.push({
			name: 'phone_number',
			title: 'Telefons',
		});

		columns.push({
			name: 'comment',
			title: 'Komentrārs',
		});

		columns.push({
			name: 'created_at',
			title: 'Izveidots',
		});

		return columns;
		//</editor-fold>
	};

	getFilters = () => {
		//<editor-fold defaultstate="collapsed" desc="getFilters">

		const filters = [];

		filters.push({
			label: 'Nosaukums',
			name: 'full_name',
			component: Input,
			componentProps: { placeholder: 'Vārds', clearable: true },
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
		const columnRenderers = {};

		columnRenderers.created_at = ({ cell }) => (
			<span className="no-wrap">{format(new Date(cell), 'dd.MM.yyyy')}</span>
		);

		columnRenderers.updated_at = ({ cell }) => (
			<span className="no-wrap">{format(new Date(cell), 'dd.MM.yyyy')}</span>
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
