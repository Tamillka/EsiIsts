import React, { Fragment, PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';

import Form from 'ui/form';
import TextArea from 'ui/inputs/textarea';
import Field from 'ui/form/field';
import Input from 'ui/inputs/input';
import LangsTab from 'ui/common/langs_tab';
import { forEach, get, set } from 'lodash-es';

// const get2 = {
// 	action: 'administration/members/actions',
// 	extraData: {
// 		action: 'get_members_info',
// 	},
// 	parseResponse: (response) => {
// 		return response.members_info;
// 	},
// };

// const update = {
// 	action: 'administration/members/actions',
// 	extraData: {
// 		action: 'set_members_info',
// 	},
// 	// onBeforeSubmit: ({ data }) => {
// 	// 	forEach(['en', 'lv'], (lang) => {
// 	// 		const message = get(
// 	// 			data,
// 	// 			`message${lang});
// 	//         set(data, message_${lang}`,
// 	// 			Base64.encode(message),
// 	// 		);
// 	// 	});
// 	// },
// 	onError: ({ Form, response }) => {
// 		Form.showError(response.msg);
// 	},
// };

const propTypes = {
	id: PropTypes.number.isRequired,
	action: PropTypes.string.isRequired,
	containerName: PropTypes.string.isRequired,
	popupName: PropTypes.string.isRequired,
	tableName: PropTypes.string.isRequired,

	//from ui
	langs: PropTypes.array,
	item: PropTypes.object,
	translations: PropTypes.object,
};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {
		langs: 'langs',
		[ownProps.containerName]: {
			data: {
				member: 'item',
				translations: 'translations',
			},
		},
	};
};

class Edit extends Component {
	constructor(props) {
		super(props);
		this.data = {};
	}

	renderLangTab = (lang) => {
		const profession = get(
			this.props.item,
			`value.value.profession_${lang}`,
			'',
		);
		const quote = get(this.props.item, `value.value.quote_${lang}`, '');

		return (
			<div>
				<Field
					label="Speciālitāte"
					name={`profession_${lang}`}
					component={Input}
					value={profession}
				/>
				<Field
					label="Citāts"
					name={`quote_${lang}`}
					component={TextArea}
					value={quote}
				/>
			</div>
		);
	};

	onSuccess = ({ response }) => {
		//<editor-fold defaultstate="collapsed" desc="onSuccess">
		const { tableName, containerName } = this.props;
		ee.trigger(events.datatable.refresh, { id: tableName });

		if (uiStore.get(`${containerName}.mounted`, false)) {
			uiStore.multiSet([
				{
					path: `${containerName}.data.item`,
					value: response.item,
				},
				{
					path: `${containerName}.data.translations`,
					value: response.translations,
				},
			]);
		}
		//</editor-fold>
	};

	renderFields = () => {
		//<editor-fold defaultstate="collapsed" desc="renderFields">
		const { item } = this.props;

		const {
			name,
			surname,
			// profession,
			// quote,
			facebook_link,
			instagram_link,
			tiktok_link,
			linkedin_link,
		} = item;

		return (
			<Fragment>
				<Field label="Vārds" name="name" component={Input} value={name} />
				<Field
					label="Uzvārds"
					name="surname"
					component={Input}
					value={surname}
				/>
				{/* <Field
					label="Speciālitāte"
					name="profession"
					component={Input}
					value={profession}
				/>
				<Field label="Citāts" name="quote" component={Input} value={quote} /> */}
				<Field
					label="Facebook"
					name="facebook_link"
					component={Input}
					value={facebook_link}
				/>
				<Field
					label="Instagram"
					name="instagram_link"
					component={Input}
					value={instagram_link}
				/>
				<Field
					label="TikTok"
					name="tiktok_link"
					component={Input}
					value={tiktok_link}
				/>
				<Field
					label="LinkedIn"
					name="linkedin_link"
					component={Input}
					value={linkedin_link}
				/>
			</Fragment>
		);
		//</editor-fold>
	};

	render() {
		const { action, langs, id } = this.props;

		return (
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
				{this.renderFields()}
				<LangsTab langs={langs} renderItem={this.renderLangTab} />
			</Form>
		);
	}
}

Edit.propTypes = propTypes;

Edit.defaultProps = defaultProps;

Edit = WithUi(uiProps)(Edit);

export default Edit;
