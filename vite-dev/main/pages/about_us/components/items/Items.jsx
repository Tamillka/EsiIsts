import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';
import styles from './Items.module.less';
// import LoadingPlaceholder from './components/loading_placeholder/LoadingPlaceholder';
import Loading from 'ui/misc/loading';
import Link from 'core/navigation/link';
import Image from 'ui/media/image';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class Items extends Component {
	constructor(props) {
		super(props);
	}

	formatDate = (dateStr) => {
		if (!dateStr) return '';
		const date = new Date(dateStr);
		const day = String(date.getDate()).padStart(2, '0');
		const month = String(date.getMonth() + 1).padStart(2, '0');
		return `${day}.${month}`;
	};

	renderItems = () => {
		const { items, loading } = this.props;

		if (loading) {
			return <Loading />;
		}

		return (
			<>
				{items.map((item) => (
					<Link to={item.url} key={item.id} className={styles.box}>
						{item.name}
					</Link>
				))}
			</>
		);
	};

	render() {
		return (
			<div className={styles.wrapper}>
				<div className={styles.container}>{this.renderItems()}</div>
			</div>
		);
	}
}

Items.propTypes = propTypes;

Items.defaultProps = defaultProps;

export default WithUi(uiProps)(Items);
