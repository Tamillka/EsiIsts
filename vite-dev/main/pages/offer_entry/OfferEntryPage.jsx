import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';
import Item from './components/item/Item';
import OffersCarousel from './components/carousel/Carousel';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {
		other_offer: 'other_offer',
		offer_items: 'offer_items',
	};
};

class CatalogEntryPage extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		const { offer_items, other_offer } = this.props;
		return (
			<>
				<Item offer_items={offer_items} />
				<OffersCarousel other_offer={other_offer} />
			</>
		);
	}
}

CatalogEntryPage.propTypes = propTypes;

CatalogEntryPage.defaultProps = defaultProps;

export default WithUi(uiProps)(CatalogEntryPage);
