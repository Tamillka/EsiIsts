import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';

import Select from 'ui/inputs/select';
import { map } from 'lodash-es';

const propTypes = {
	//from ui
	options: PropTypes.array,
};

const defaultProps = {
	//from ui
	options: [],
};

const uiProps = (ownProps) => {
	return {
		SelectOptions: {
			categories: 'options',
		},
	};
};

class CategorySelect extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		const { options, ...props } = this.props;

		const _options = map(options, (o) => {
			return {
				label: o.category,
				value: o.id,
			};
		});

		return <Select options={_options} {...props} />;
	}
}

CategorySelect.propTypes = propTypes;

CategorySelect.defaultProps = defaultProps;

CategorySelect = WithUi(uiProps)(CategorySelect);

export default CategorySelect;
