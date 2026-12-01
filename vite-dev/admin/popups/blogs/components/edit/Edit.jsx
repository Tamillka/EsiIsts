import React, { Fragment, PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';
import TextArea from 'ui/inputs/textarea';
import Form from 'ui/form';
import Field from 'ui/form/field';
import Input from 'ui/inputs/input';
import LangsTab from 'ui/common/langs_tab';
import { forEach, get, set } from 'lodash-es';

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
				blog: 'item',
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
		const name = get(this.props.item, `value.value.name_${lang}`, '');
		const description = get(
			this.props.item,
			`value.value.description_${lang}`,
			'',
		);
		const period = get(this.props.item, `value.value.period_${lang}`, '');

		return (
			<div>
				<Field
					label="Nosaukums"
					name={`name_${lang}`}
					component={Input}
					value={name}
				/>
				<Field
					label="Apraksts"
					name={`description_${lang}`}
					component={TextArea}
					value={description}
				/>
				<Field
					label="Laika periods"
					name={`period_${lang}`}
					component={Input}
					value={period}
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

		const { location } = item;

		return (
			<Fragment>
				{/* <Field label="Nosaukums" name="name" component={Input} value={name} />
				<Field
					label="Apraksts"
					name="description"
					component={Input}
					value={description}
				/>
				<Field
					label="Laika periods"
					name="period"
					component={Input}
					value={period}
				/> */}
				<Field
					label="Lokācija"
					name="location"
					component={Input}
					value={location}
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
