import React, { PureComponent as Component, Fragment } from 'react';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';
import { get, head } from 'lodash-es';

import EditContentForm from 'cms/content';
import Field from 'ui/form/field';
import Input from 'ui/inputs/input';
import TextArea from 'ui/inputs/textarea';
import LangsTab from 'ui/common/langs_tab';

const propTypes = {
	//from ui
	loading: PropTypes.bool,
	langData: PropTypes.object,
	langs: PropTypes.array,
};

const defaultProps = {
	//from ui
	loading: true,
};

const uiProps = ownProps => {
	return {
		CMSPopup: {
			loading: 'loading',
			langs: 'langs',
			content: {
				langData: 'langData',
			},
		},
	};
};

class Factscontent extends Component {
	constructor(props) {
		super(props);
	}

	componentDidMount() {
		//<editor-fold defaultstate="collapsed" desc="componentDidMount">
		uiStore.update('CMSPopup', {
			title: 'Edit factscontent',
		});
		//</editor-fold>
	}

	renderForm = () => {
		//<editor-fold defaultstate="collapsed" desc="renderForm">
		const { loading, langs  } = this.props;

		if (loading) {
			return null;
		}

		
		return (
			<Fragment>
				<LangsTab langs={langs} renderItem={this.renderLangTab} />
			</Fragment>
		);
		//</editor-fold>
	};

	renderLangTab = lang => {
		//<editor-fold defaultstate="collapsed" desc="renderLangTab">
		const { langData } = this.props;
		const _langData = get(langData, lang, {});

		const title1 = get(_langData, 'title1', '');
		const desc1 = get(_langData, 'desc1', '');
		const title2 = get(_langData, 'title2', '');
		const desc2 = get(_langData, 'desc2', '');
		const title3 = get(_langData, 'title3', '');
		const desc3 = get(_langData, 'desc3', '');
		const title4 = get(_langData, 'title4', '');
		const desc4 = get(_langData, 'desc4', '');

		return (
			<Fragment>
				<Field
					label="Nosaukums 1"
					name={`${lang}_title1`}
					component={Input}
					value={title1}
				/>
				<Field
					label="Apraksts 1"
					name={`${lang}_desc1`}
					component={TextArea}
					value={desc1}
				/>
				<Field
					label="Nosaukums 2"
					name={`${lang}_title2`}
					component={Input}
					value={title2}
				/>
				<Field
					label="Apraksts 2"
					name={`${lang}_desc2`}
					component={TextArea}
					value={desc2}
				/>
				<Field
					label="Nosaukums 3"
					name={`${lang}_title3`}
					component={Input}
					value={title3}
				/>
				<Field
					label="Apraksts 3"
					name={`${lang}_desc3`}
					component={TextArea}
					value={desc3}
				/>
				<Field
					label="Nosaukums 4"
					name={`${lang}_title4`}
					component={Input}
					value={title4}
				/>
				<Field
					label="Apraksts 4"
					name={`${lang}_desc4`}
					component={TextArea}
					value={desc4}
				/>
			</Fragment>
		);
		//</editor-fold>
	};

	render() {
		return (
			<Fragment>
				<EditContentForm name="factscontent">
					{this.renderForm()}
				</EditContentForm>
			</Fragment>
		);
	}
}

Factscontent.propTypes = propTypes;

Factscontent.defaultProps = defaultProps;

Factscontent = WithUi(uiProps)(Factscontent);

export default Factscontent;
