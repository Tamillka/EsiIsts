import React, { PureComponent as Component, Fragment } from 'react';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';
import { get, head } from 'lodash-es';

import EditContentForm from 'cms/content';
import Field from 'ui/form/field';
import Input from 'ui/inputs/input';
import TextArea from 'ui/inputs/textarea';
import ImageAdministration from 'ui/media/administration/image/cms';
import LangsTab from 'ui/common/langs_tab';

const propTypes = {
	//from ui
	loading: PropTypes.bool,
	langData: PropTypes.object,
	langs: PropTypes.array,
	images: PropTypes.array,
};

const defaultProps = {
	//from ui
	loading: true,
};

const uiProps = (ownProps) => {
	return {
		CMSPopup: {
			loading: 'loading',
			langs: 'langs',
			content: {
				langData: 'langData',
				media: {
					images: 'images',
				},
			},
		},
	};
};

class Aboutcontent extends Component {
	constructor(props) {
		super(props);
	}

	componentDidMount() {
		//<editor-fold defaultstate="collapsed" desc="componentDidMount">
		uiStore.update('CMSPopup', {
			title: 'Edit aboutcontent',
		});
		//</editor-fold>
	}

	renderImageAdministration = () => {
		//<editor-fold defaultstate="collapsed" desc="renderImageAdministration">
		const { images, loading } = this.props;

		if (loading) {
			return null;
		}

		return <ImageAdministration id={head(images)} />;
		//</editor-fold>
	};

	renderForm = () => {
		//<editor-fold defaultstate="collapsed" desc="renderForm">
		const { loading, langs } = this.props;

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

	renderLangTab = (lang) => {
		//<editor-fold defaultstate="collapsed" desc="renderLangTab">
		const { langData } = this.props;
		const _langData = get(langData, lang, {});

		const title = get(_langData, 'title', '');
		const desc1 = get(_langData, 'desc1', '');
		const desc2 = get(_langData, 'desc2', '');

		return (
			<Fragment>
				<Field
					label="Nosaukums"
					name={`${lang}_title`}
					component={Input}
					value={title}
				/>
				<Field
					label="Apraksts 1.rindkopa"
					name={`${lang}_desc1`}
					component={TextArea}
					value={desc1}
				/>
				<Field
					label="Apraksts 2.rindkopa"
					name={`${lang}_desc2`}
					component={TextArea}
					value={desc2}
				/>
			</Fragment>
		);
		//</editor-fold>
	};

	render() {
		return (
			<Fragment>
				{this.renderImageAdministration()}
				<EditContentForm name="aboutcontent">
					{this.renderForm()}
				</EditContentForm>
			</Fragment>
		);
	}
}

Aboutcontent.propTypes = propTypes;

Aboutcontent.defaultProps = defaultProps;

Aboutcontent = WithUi(uiProps)(Aboutcontent);

export default Aboutcontent;
