import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';
import Items from './components/items/Items';
import styles from './DonePage.module.less';
import Hero from './components/hero/Hero';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class DonePage extends Component {
	constructor(props) {
		super(props);
		this.state = {
			items: null,
			loading: true,
		};
	}

	componentDidMount() {
		this.getData();
	}

	getData = () => {
		this.setState({ loading: true });
		remoteRequest({
			url: 'blogs/search',
			// data: {
			// 	category_id: category_id,
			// },
			onSuccess: (response) => {
				this.setState({ loading: false, items: response.rows });
			},
			onError: (response) => {
				showAlert({ content: response.msg });
			},
		});
	};

	render() {
		const { items, loading } = this.state;
		return (
			<>
				<Hero />
				<Items items={items} loading={loading} />
			</>
		);
	}
}

DonePage.propTypes = propTypes;

DonePage.defaultProps = defaultProps;

export default WithUi(uiProps)(DonePage);
