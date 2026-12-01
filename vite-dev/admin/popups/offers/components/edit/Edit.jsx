import React, { Fragment, PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';

import Form from 'ui/form';
import Field from 'ui/form/field';
import Input from 'ui/inputs/input';

import OfferCategorySelect from 'admin/components/ui/inputs/select/offers_categories';
import MembersSelect from 'admin/components/ui/inputs/select/members';
import DateTimePicker from 'ui/inputs/datetime_picker';
import CKEditor from 'ui/editors/ckeditor';
import { Base64 } from 'js-base64';
import { forEach, get, replace } from 'lodash-es';
import LangsTab from 'ui/common/langs_tab';
import TextArea from 'ui/inputs/textarea';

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
				offer: 'item',
				translations: 'translations',
			},
		},
	};
};

class Edit extends Component {
	constructor(props) {
		super(props);
	}

	renderLangTab = (lang) => {
		//<editor-fold defaultstate="collapsed" desc="renderLangTab">
		const { translations } = this.props;

		const title = get(translations, `${lang}.title`, '');
		const content = get(translations, `${lang}.data.content`, '');
		const age_limit = get(translations, `${lang}.data.age_limit`, '');

		return (
			<Fragment>
				<Field
					label={'Nosaukums'}
					name={`${lang}_title`}
					component={Input}
					value={title}
				/>
				<Field
					label="Mērķa grupa"
					name={`${lang}_age_limit`}
					component={Input}
					value={age_limit}
				/>
				<Field
					label={'Apraksts'}
					name={`${lang}_content`}
					component={CKEditor}
					value={content}
				/>
				<Field
					label={'Meta tituls'}
					name={`${lang}_meta_title`}
					component={Input}
					value={get(translations, `${lang}.data.meta_title`, '')}
				/>
				<Field
					label={'Meta apraksts'}
					name={`${lang}_meta_description`}
					component={TextArea}
					value={get(translations, `${lang}.data.meta_description`, '')}
				/>
			</Fragment>
		);
		//</editor-fold>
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
			offer_category_id,
			start_date,
			end_date,
			location,
			price,
			leader_id,
		} = item;

		return (
			<Fragment>
				<Field
					label="Kategorija"
					name="offer_category_id"
					component={OfferCategorySelect}
					value={offer_category_id}
				/>
				<Field
					label="Uzsākšanas datums"
					name="start_date"
					component={DateTimePicker}
					value={start_date}
				/>
				<Field
					label="Noslēguma datums"
					name="end_date"
					component={DateTimePicker}
					value={end_date}
				/>
				<Field label="Cena" name="price" component={Input} value={price} />
				<Field
					label="Atrašanās vieta"
					name="location"
					component={Input}
					value={location}
				/>
				<Field
					label="Programmas vadītājs"
					name="leader_id"
					component={MembersSelect}
					value={leader_id}
				/>
			</Fragment>
		);
		//</editor-fold>
	};

	render() {
		const { action, id, langs } = this.props;

		return (
			<Form
				action={action}
				extraData={{
					action: 'update',
					id: id,
				}}
				onBeforeSubmit={this.onBeforeSubmit}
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
