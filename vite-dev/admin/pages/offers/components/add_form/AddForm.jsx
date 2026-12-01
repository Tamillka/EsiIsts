import React, { Fragment, PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';

import Form from 'ui/form';
import Field from 'ui/form/field';
import Input from 'ui/inputs/input';
import DateTimePicker from 'ui/inputs/datetime_picker';
import OfferCategorySelect from 'admin/components/ui/inputs/select/offers_categories';
import MembersSelect from 'admin/components/ui/inputs/select/members';
import CKEditor from 'ui/editors/ckeditor';

import LangsTab from 'ui/common/langs_tab';
import { forEach, replace } from 'lodash-es';
import { Base64 } from 'js-base64';

const propTypes = {
	popupName: PropTypes.string.isRequired,
	tableName: PropTypes.string.isRequired,
	action: PropTypes.string.isRequired,

	//from ui
	langs: PropTypes.array,
};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {
		langs: 'langs',
	};
};

class AddForm extends Component {
	constructor(props) {
		super(props);
	}

	renderLangTab = (lang) => {
		return (
			<div>
				<Field label="Nosaukums" name={`${lang}_title`} component={Input} />
				<Field
					label="Mērķa grupa"
					name={`${lang}_age_limit`}
					component={Input}
				/>
				<Field label="Apraksts" name={`${lang}_content`} component={CKEditor} />
			</div>
		);
	};

	onBeforeSubmit = ({ data }) => {
		//<editor-fold defaultstate="collapsed" desc="onBeforeSubmit">
		const { langs } = this.props;

		forEach(data, (r, key) => {
			const check = key.substr(0, 3);

			if (check[2] === '_' && _g.inArray(key.substr(0, 2), langs)) {
				const lang = key.substr(0, 2);
				const checkKey = replace(key, `${lang}_`, '');

				if (_g.inArray(checkKey, ['content'])) {
					data[key] = Base64.encode(data[key]);
				}
			}
		});
		//</editor-fold>
	};

	onSuccess = () => {
		//<editor-fold defaultstate="collapsed" desc="onSuccess">
		const { tableName } = this.props;

		ee.trigger(events.datatable.refresh, { id: tableName });
		//</editor-fold>
	};

	renderFields = () => {
		//<editor-fold defaultstate="collapsed" desc="renderFields">

		return (
			<Fragment>
				<Field
					label="Kategorija"
					name="offer_category_id"
					component={OfferCategorySelect}
				/>
				<Field
					label="Uzsākšanas datums"
					name="start_date"
					component={DateTimePicker}
				/>
				<Field
					label="Noslēguma datums"
					name="end_date"
					component={DateTimePicker}
				/>
				<Field label="Cena" name="price" component={Input} />
				<Field label="Atrašanās vieta" name="location" component={Input} />
				<Field
					label="Programmas vadītājs"
					name="leader_id"
					component={MembersSelect}
				/>
			</Fragment>
		);
		//</editor-fold>
	};

	render() {
		const { action, langs } = this.props;

		return (
			<Form
				action={action}
				extraData={{
					action: 'create',
				}}
				refresh={true}
				onSuccess={this.onSuccess}
				onBeforeSubmit={this.onBeforeSubmit}
				submit={{
					title: 'Pievienot',
				}}>
				{this.renderFields()}
				<LangsTab langs={langs} renderItem={this.renderLangTab} />
			</Form>
		);
	}
}

AddForm.propTypes = propTypes;

AddForm.defaultProps = defaultProps;

AddForm = WithUi(uiProps)(AddForm);

export default AddForm;
