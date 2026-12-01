import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import MaxWidth from 'ui/layout/max_width';
import Title from 'ui/common/title';
import Card from 'ui/common/card';
import Requisites from './components/requisites';

const propTypes = {};

const defaultProps = {};

class ComparyRequisites extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<Card>
				<Title>Kompānijas rekvizīti</Title>
				<MaxWidth>
					<Requisites />
				</MaxWidth>
			</Card>
		);
	}
}

ComparyRequisites.propTypes = propTypes;

ComparyRequisites.defaultProps = defaultProps;

export default ComparyRequisites;
