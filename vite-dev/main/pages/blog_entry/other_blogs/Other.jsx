import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from './Other.module.less';

import WithUi from 'hoc/store/ui';
import Items from '../../have_done/components/items/Items';

const propTypes = {
	currentId: PropTypes.number.isRequired,
};

const defaultProps = {
	currentId: null,
};

const uiProps = (ownProps) => {
	return {};
};

class Other extends Component {
	constructor(props) {
		super(props);
		this.state = {
			items: null,
			loading: true,
		};
	}

	componentDidMount() {
		this.getOtherBlogs();
	}

	getOtherBlogs = () => {
		const { currentId } = this.props;

		this.setState({ loading: true });

		remoteRequest({
			url: 'blogs/search',
			onSuccess: (response) => {
				const allItems = response.rows || [];
				const filtered = allItems
					.filter((item) => item.id !== currentId)
					.slice(0, 3);

				this.setState({ items: filtered, loading: false });
			},
			onError: (response) => {
				showAlert({ content: response.msg });
			},
		});
	};

	render() {
		const { items, loading } = this.state;

		if (!items || items.length === 0) return null;

		return (
			<div className={styles.wrapper}>
				<div className={styles.content}>
					<div className={styles.heading}>Citi notikumi</div>
					<Items
						items={items}
						loading={loading}
						className={styles.innerItems}
					/>
				</div>
			</div>
		);
	}
}

Other.propTypes = propTypes;

Other.defaultProps = defaultProps;

export default WithUi(uiProps)(Other);
