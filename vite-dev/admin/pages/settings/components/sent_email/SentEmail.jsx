import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import { Base64 } from 'js-base64';

import MaxWidth from 'ui/layout/max_width';
import EditForm from 'ui/administration/edit_form';
import Field from 'ui/form/field';
import CKEditor from 'ui/editors/ckeditor';
import Input from 'ui/inputs/input';
import LangsTab from 'ui/common/langs_tab';
import { forEach, get, set } from 'lodash-es';

const get2 = {
	action: 'administration/settings/actions',
	extraData: {
		action: 'get_sent_email',
	},
	parseResponse: (response) => {
		return response.sent_email;
	},
};

const update = {
	action: 'administration/settings/actions',
	extraData: {
		action: 'set_sent_email',
	},
	onBeforeSubmit: ({ data }) => {
		forEach(['en', 'lv'], (lang) => {
			const message = get(data, `message_${lang}`);
			set(data, `message_${lang}`, Base64.encode(message));
		});
	},
	onError: ({ Form, response }) => {
		Form.showError(response.msg);
	},
};

const propTypes = {};

const defaultProps = {};

class OrderSentEmail extends Component {
	constructor(props) {
		super(props);

		this.data = {};
	}

	renderForm = ({ data }) => {
		//<editor-fold defaultstate="collapsed" desc="renderForm">
		this.data = data;

		return <LangsTab langs={['lv', 'en']} renderItem={this.renderLangTab} />;
		//</editor-fold>
	};

	renderLangTab = (lang) => {
		//<editor-fold defaultstate="collapsed" desc="renderLangTab">

		const title = get(this.data, `subject_${lang}`, '');
		const message = get(this.data, `message_${lang}`, '');

		return (
			<div>
				<Field
					label="Tēma"
					name={`subject_${lang}`}
					component={Input}
					value={title}
				/>
				<Field
					label="Ziņa"
					name={`message_${lang}`}
					component={CKEditor}
					value={message}
				/>
			</div>
		);
		//</editor-fold>
	};

	render() {
		return (
			<MaxWidth>
				<EditForm
					get={get2}
					update={update}
					render={this.renderForm}
					FormProps={{
						submit: {
							title: 'Saglabāt',
						},
					}}
				/>
			</MaxWidth>
		);
	}
}

OrderSentEmail.propTypes = propTypes;

OrderSentEmail.defaultProps = defaultProps;

export default OrderSentEmail;
