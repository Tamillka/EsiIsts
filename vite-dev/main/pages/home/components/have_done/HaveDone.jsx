import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';
import styles from './HaveDone.module.less';
import Loading from 'ui/misc/loading';
import Link from 'core/navigation/link';
import Image from 'ui/media/image';
import CalendarIcon from 'main/components/ui/svg/CalendarIcon';
import Location from 'main/components/ui/svg/Location';
import GalleryIcon from 'main/components/ui/svg/GalleryIcon';
import BlogDecoration from 'main/components/ui/svg/BlogDecoration';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class HaveDone extends Component {
	constructor(props) {
		super(props);
		this.state = {
			showAll: false,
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
			onSuccess: (response) => {
				this.setState({ items: response.rows, loading: false });
			},
			onError: (response) => {
				showAlert({ content: response.msg });
				this.setState({ loading: false });
			},
		});
	};

	handleLoadMore = () => {
		this.setState({ showAll: true });
	};

	handleShowLess = () => {
		this.setState({ showAll: false });
	};

	formatDate = (dateStr) => {
		if (!dateStr) return '';
		const date = new Date(dateStr);
		const day = String(date.getDate()).padStart(2, '0');
		const month = String(date.getMonth() + 1).padStart(2, '0');
		return `${day}.${month}`;
	};

	renderItems = () => {
		const { items, loading } = this.state;
		const { showAll } = this.state;

		if (loading) {
			return <Loading />;
		}

		if (!Array.isArray(items) || items.length === 0) {
			return <div>No items found.</div>;
		}

		const limit = this.getVisibleLimit();
		const visibleItems = showAll ? items : items.slice(0, limit);

		return (
			<>
				{visibleItems.map((item) => (
					<div key={item.id} className={styles.box}>
						<Link to={item.url}>
							<div className={styles.image}>
								<Image className={styles.img} src={item.image?.image} />
							</div>
							<div className={styles.overlay} />
							<div className={styles.info}>
								<div className={styles.heading}>{item.name}</div>
								<div className={styles.hidden}>
									<div className={styles.block}>
										<CalendarIcon color="white" />
										<div className={styles.text}>{item.period}</div>
									</div>
									<div className={styles.block}>
										<Location color="white" />
										<div className={styles.text}>{item.location}</div>
									</div>
								</div>
							</div>

							<GalleryIcon />
						</Link>
					</div>
				))}
			</>
		);
	};

	getVisibleLimit = () => {
		return window.innerWidth <= 890 ? 3 : 6;
	};

	render() {
		const { items, showAll } = this.state;

		const hasItems = Array.isArray(items) && items.length > 0;
		return (
			<div className={`${styles.wrapper} ${this.props.className || ''}`}>
				<div className={styles.content}>
					<div className={styles.topInfo}>
						<div className={styles.heading}>Mūsu paveiktais</div>
						<Link
							to={_g.getMainUrl(true) + 'paveiktais'}
							className={styles.btn}>
							<div className={styles.textBtn}>Skatīt visus</div>
						</Link>
					</div>
					<div className={styles.container}>{this.renderItems()}</div>

					{hasItems && !showAll && items.length > this.getVisibleLimit() && (
						<div className={styles.moreBoxes} onClick={this.handleLoadMore}>
							<div className={styles.text2}>Ielādēt vēl</div>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="16"
								height="17"
								viewBox="0 0 16 17"
								fill="none"
								className={styles.svg}>
								<path
									d="M13.3538 7.29836L8.35378 12.2984C8.30735 12.3449 8.2522 12.3817 8.1915 12.4069C8.13081 12.4321 8.06574 12.445 8.00003 12.445C7.93433 12.445 7.86926 12.4321 7.80856 12.4069C7.74786 12.3817 7.69272 12.3449 7.64628 12.2984L2.64628 7.29836C2.55246 7.20454 2.49976 7.0773 2.49976 6.94461C2.49976 6.81193 2.55246 6.68468 2.64628 6.59086C2.7401 6.49704 2.86735 6.44434 3.00003 6.44434C3.13272 6.44434 3.25996 6.49704 3.35378 6.59086L8.00003 11.2377L12.6463 6.59086C12.6927 6.54441 12.7479 6.50756 12.8086 6.48242C12.8693 6.45728 12.9343 6.44434 13 6.44434C13.0657 6.44434 13.1308 6.45728 13.1915 6.48242C13.2522 6.50756 13.3073 6.54441 13.3538 6.59086C13.4002 6.63732 13.4371 6.69247 13.4622 6.75317C13.4874 6.81386 13.5003 6.87892 13.5003 6.94461C13.5003 7.01031 13.4874 7.07537 13.4622 7.13606C13.4371 7.19676 13.4002 7.25191 13.3538 7.29836Z"
									fill="currentColor"
								/>
							</svg>
						</div>
					)}

					{hasItems && showAll && items.length > this.getVisibleLimit() && (
						<div className={styles.moreBoxes} onClick={this.handleShowLess}>
							<div className={styles.text2}>Rādīt mazāk</div>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="16"
								height="17"
								viewBox="0 0 16 17"
								fill="none"
								className={styles.svg}>
								<path
									d="M13.3538 9.59086L8.35378 4.59086C8.30735 4.54441 8.2522 4.50756 8.1915 4.48242C8.13081 4.45728 8.06574 4.44434 8.00003 4.44434C7.93433 4.44434 7.86926 4.45728 7.80856 4.48242C7.74786 4.50756 7.69272 4.54441 7.64628 4.59086L2.64628 9.59086C2.55246 9.68468 2.49976 9.81193 2.49976 9.94461C2.49976 10.0773 2.55246 10.2045 2.64628 10.2984C2.7401 10.3922 2.86735 10.4449 3.00003 10.4449C3.13272 10.4449 3.25996 10.3922 3.35378 10.2984L8.00003 5.65161L12.6463 10.2984C12.6927 10.3449 12.7479 10.3817 12.8086 10.4069C12.8693 10.4321 12.9343 10.445 13 10.445C13.0657 10.445 13.1308 10.4321 13.1915 10.4069C13.2522 10.3817 13.3073 10.3449 13.3538 10.2984C13.4002 10.2519 13.4371 10.1968 13.4622 10.1361C13.4874 10.0754 13.5003 10.0103 13.5003 9.94461C13.5003 9.87892 13.4874 9.81386 13.4622 9.75317C13.4371 9.69247 13.4002 9.63732 13.3538 9.59086Z"
									fill="currentColor"
								/>
							</svg>
						</div>
					)}
				</div>
				<BlogDecoration />
			</div>
		);
	}
}

HaveDone.propTypes = propTypes;
HaveDone.defaultProps = defaultProps;

export default WithUi(uiProps)(HaveDone);
