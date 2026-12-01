import React, { PureComponent as Component, Fragment } from 'react';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';
import { get, head } from 'lodash-es';

import EditContentForm from 'cms/content';
import Field from 'ui/form/field';
import Input from 'ui/inputs/input';
import LangsTab from 'ui/common/langs_tab';

const propTypes = {
	//from ui
	loading: PropTypes.bool,
	data: PropTypes.object,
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
				data: 'data',
				langData: 'langData',
			},
		},
	};
};

class Contactcontent extends Component {
	constructor(props) {
		super(props);
	}

	componentDidMount() {
		//<editor-fold defaultstate="collapsed" desc="componentDidMount">
		uiStore.update('CMSPopup', {
			title: 'Edit contactcontent',
		});
		//</editor-fold>
	}

	renderForm = () => {
		//<editor-fold defaultstate="collapsed" desc="renderForm">
		const { loading, langs , data } = this.props;

		if (loading) {
			return null;
		}

		const address = get(data, 'address', '');
		const email = get(data, 'email', '');
		const phone = get(data, 'phone', '');
		
		return (
			<Fragment>
				<Field 
					label="Adrese" 
					name="address" 
					component={Input}
					value={address}
				/>
				<Field 
					label="E-pasts" 
					name="email" 
					component={Input}
					value={email}
				/>
				<Field 
					label="Talrunis" 
					name="phone" 
					component={Input}
					value={phone}
				/>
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
		const title2 = get(_langData, 'title2', '');

		return (
			<Fragment>
				<Field
					label="Nosaukums 1"
					name={`${lang}_title1`}
					component={Input}
					value={title1}
				/>
				<Field
					label="Nosaukums 2"
					name={`${lang}_title2`}
					component={Input}
					value={title2}
				/>
			</Fragment>
		);
		//</editor-fold>
	};

	render() {
		return (
			<Fragment>
				<EditContentForm name="contactcontent">
					{this.renderForm()}
				</EditContentForm>
			</Fragment>
		);
	}
}

Contactcontent.propTypes = propTypes;

Contactcontent.defaultProps = defaultProps;

Contactcontent = WithUi(uiProps)(Contactcontent);

export default Contactcontent;
