import React, { Fragment, PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';

import Form from 'ui/form';
import Field from 'ui/form/field';
import Input from 'ui/inputs/input';
import LangsTab from 'ui/common/langs_tab';
import { forEach, get, set } from 'lodash-es';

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
		this.data = {};
	}

	renderLangTab = (lang) => {
		// const profession = get(
		// 	this.props.item,
		// 	`value.value.profession_${lang}`,
		// 	'',
		// );
		// const quote = get(this.props.item, `value.value.quote_${lang}`, '');

		return (
			<div>
				<Field
					label="Speciālitāte"
					name={`profession_${lang}`}
					component={Input}
				/>
				<Field label="Citāts" name={`quote_${lang}`} component={Input} />
			</div>
		);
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
				<Field label="Vārds" name="name" component={Input} />
				<Field label="Uzvārds" name="surname" component={Input} />
				{/* <Field label="Speciālitāte" name="profession" component={Input} />
				<Field label="Citāts" name="quote" component={Input} /> */}
				<Field label="Facebook" name="facebook_link" component={Input} />
				<Field label="Instagram" name="instagram_link" component={Input} />
				<Field label="TikTok" name="tiktok_link" component={Input} />
				<Field label="LinkedIn" name="linkedin_link" component={Input} />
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
