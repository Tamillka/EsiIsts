import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';
import Categories from './components/categories/Categories';
import Items from './components/items/Items';
import styles from './OffersSection.module.less';
import Link from 'core/navigation/link';

import Editable from 'cms/editable';

const propTypes = {
	langData: PropTypes.any,
};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {
		content: {
			offercontent: {
				langData: 'langData',
			},
		},
	};
};

class OfferSection extends Component {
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
		const { langData } = this.props;

		return (
			<div className={styles.wrapper}>
				<div className={styles.content}>
					<div className={styles.text_container}>
						<div className={styles.box}>
							<div className={styles.left}>
								<Editable
									edit={{
										name: 'offercontent',
									}}>
									<h1>{langData.title}</h1>
									<p>{langData.desc}</p>
								</Editable>
							</div>
							<div className={styles.right}>
								<Link
									to={_g.getMainUrl(true) + 'offer'}
									classNames={{ linki: styles.linki }}>
									Skatīt visus
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="24"
										height="24"
										viewBox="0 0 24 24"
										fill="none">
										<path
											className={styles.svg}
											d="M12 4L10.59 5.41L16.17 11H4V13H16.17L10.59 18.59L12 20L20 12L12 4Z"
											fill="#182223"
										/>
									</svg>
								</Link>
							</div>
						</div>
						<div className={styles.line} />
					</div>
					<div className={styles.categoriesAndItems}>
						<Categories
							setCategory={this.setCategory}
							loading={loading}
							active_category={category}
						/>
						<Items items={items} loading={loading} />
					</div>
				</div>
			</div>
		);
	}
}

OfferSection.propTypes = propTypes;
OfferSection.defaultProps = defaultProps;

export default WithUi(uiProps)(OfferSection);
