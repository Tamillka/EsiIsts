import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';
import Categories from './components/categories/Categories';
import Items from './components/items/Items';
import styles from './OfferPage.module.less';
import Hero from '../have_done/components/hero/Hero';
import Donation from '../home/components/donations/Donation';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class OfferPage extends Component {
	constructor(props) {
		super(props);
		this.state = {
			category: null,
			items: null,
			loading: true,
		};
	}

	componentDidMount() {
		this.getData();
	}

	getData = (category_id = null) => {
		this.setState({ loading: true });
		remoteRequest({
			url: 'offer/search',
			data: {
				category_id: category_id,
			},
			onSuccess: (response) => {
				this.setState({ loading: false, items: response.rows });
			},
			onError: (response) => {
				showAlert({ content: response.msg });
			},
		});
	};

	setCategory = (category_id = null) => {
		this.setState({ category: category_id });
		this.getData(category_id);
	};

	render() {
		const { category, items, loading } = this.state;
		return (
			<>
				<Hero
					backgroundImage="/img/ui/media/offer_bg.jpg"
					heading="Mēs piedāvājam"
					text="Bet lielākajā daļā no tiem ir veikti dažāda veida labojumi, piemēram, humoristiski iespraudumi vai nejauši vārdi, kas pat aptuveni nav līdzīgi latīņu valodai.."
				/>
				<div className={styles.wrapper}>
					<div className={styles.content}>
						<Categories
							setCategory={this.setCategory}
							loading={loading}
							active_category={category}
						/>
						<Items items={items} loading={loading} />
					</div>
				</div>
				<Donation />
			</>
		);
	}
}

OfferPage.propTypes = propTypes;

OfferPage.defaultProps = defaultProps;

export default WithUi(uiProps)(OfferPage);
