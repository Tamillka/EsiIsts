import { PureComponent as Component } from 'react';

import EditForm from 'ui/administration/edit_form';
import Field from 'ui/form/field';
import Input from 'ui/inputs/input';
import { get } from 'lodash-es';

const get2 = {
	action: 'administration/settings/actions',
	extraData: {
		action: 'get_company_requisites',
	},
	parseResponse: (response) => {
		return response.company_requisites;
	},
};

const update = {
	action: 'administration/settings/actions',
	extraData: {
		action: 'set_company_requisites',
	},
};

const propTypes = {};

const defaultProps = {};

class Requisites extends Component {
	constructor(props) {
		super(props);
		this.data = {};
	}

	renderFields = ({ data }) => {
		//<editor-fold defaultstate="collapsed" desc="renderFields">

		const company_name = get(data, 'company_name', '');
		const legal_address = get(data, 'legal_address', '');
		const physical_address = get(data, 'physical_address', '');
		const phone = get(data, 'phone', '');
		const email = get(data, 'email', '');
		const registration_number = get(data, 'registration_number', '');
		const vat_number = get(data, 'vat_number', '');
		const bank_account = get(data, 'bank_account', '');
		const bank = get(data, 'bank', '');

		return (
			<div>
				<Field
					label="Kompānijas nosaukums"
					name="company_name"
					component={Input}
					value={company_name}
				/>
				<Field
					label="Jurid. adrese"
					name="legal_address"
					component={Input}
					value={legal_address}
				/>
				<Field
					label="Fiz. adrese"
					name="physical_address"
					component={Input}
					value={physical_address}
				/>
				<Field label="Tālrunis" name="phone" component={Input} value={phone} />
				<Field
					label="E-pasts"
					name="email"
					component={Input}
					value={email}
					isEmail={true}
				/>
				<Field
					label="Reģistrācijas numurs"
					name="registration_number"
					component={Input}
					value={registration_number}
				/>
				<Field
					label="PVN Nr."
					name="vat_number"
					component={Input}
					value={vat_number}
				/>
				<Field label="Banka" name="bank" component={Input} value={bank} />
				<Field
					label="Konts"
					name="bank_account"
					component={Input}
					value={bank_account}
				/>
			</div>
		);
		//</editor-fold>
	};

	render() {
		return (
			<EditForm
				get={get2}
				update={update}
				render={this.renderFields}
				FormProps={{
					submit: {
						title: 'Saglabāt',
					},
				}}
			/>
		);
	}
}

Requisites.propTypes = propTypes;

Requisites.defaultProps = defaultProps;

export default Requisites;
