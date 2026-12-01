import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from './Members.module.less';
import Carousel from 'ui/common/carousel';
import Member from '../our_members/member/Member';
import PreviousButton from 'main/components/ui/svg/PreviousButton';
import NextButton from 'main/components/ui/svg/NextButton';

import Editable from 'cms/editable';

import WithUi from 'hoc/store/ui';

const propTypes = {
	langData: PropTypes.any,
};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {
		content: {
			commandcontent: {
				langData: 'langData',
			},
		},
	};
};

class Members extends Component {
	constructor(props) {
		super(props);
		this.state = {
			membersData: [],
			loading: true,
		};
	}

	componentDidMount() {
		this.getMembers();
	}

	getMembers = () => {
		this.setState({ loading: true });
		remoteRequest({
			url: 'members/search',
			onSuccess: (response) => {
				this.setState({ membersData: response.rows, loading: false });
			},
			onError: (response) => {
				showAlert({ content: response.msg });
				this.setState({ loading: false });
			},
		});
	};

	render() {
		const { membersData, loading } = this.state;
		const { langData } = this.props;

		if (loading) {
			return <div>Loading...</div>;
		}

		return (
			<div className={styles.wrapper}>
				<div className={styles.content}>
					<div className={styles.info}>
						<Editable
							edit={{
								name: 'commandcontent',
							}}>
							<div className={styles.heading}>{langData.title}</div>
							<div className={styles.text}>{langData.desc}</div>
						</Editable>
					</div>
					<div className={styles.block}>
						<Carousel
							items={membersData}
							pageMode={true}
							multiple={true}
							infinite={false}
							getGridProps={() => ({
								gutter: 30,
								minWidth: 250,
							})}
							renderArrow={({ direction, onClick, disabled }) => (
								<button
									onClick={onClick}
									disabled={disabled}
									className={`${styles.arrowButton} ${
										direction === 'left' ? styles.arrowLeft : styles.arrowRight
									}`}>
									{direction === 'left' ? (
										<PreviousButton fill="#182223" />
									) : (
										<NextButton fill="#182223" />
									)}
								</button>
							)}
							renderDot={({ index, active, onClick }) => (
								<div
									key={index}
									onClick={onClick}
									className={`mx-1 inline-block rounded cursor-pointer ${
										active ? 'bg-[#182223] w-2 h-2' : 'bg-[#1822234D] w-2 h-2'
									}`}
								/>
							)}
							render={({ items, arrows, dots, classNames, containerRef }) => {
								const arrowArray = React.Children.toArray(
									arrows.props.children,
								);
								const leftArrow = arrowArray[0] || null;
								const rightArrow = arrowArray[2] || null;

								return (
									<div ref={containerRef} className={styles.carouselContainer}>
										<div className={classNames.wrapper}>{items}</div>
										<div className={styles.navigation}>
											<div className={styles.arrowLeft}>{leftArrow}</div>
											<div className={styles.dots}>{dots}</div>
											<div className={styles.arrowRight}>{rightArrow}</div>
										</div>
									</div>
								);
							}}
							renderItem={({ item, gridItemWidth }) => (
								<div className={styles.members}>
									<Member
										name={item.name}
										surname={item.surname}
										role={item.profession}
										quote={item.quote}
										image={item.image.image}
									/>
								</div>
							)}
						/>
					</div>
				</div>
			</div>
		);
	}
}

Members.propTypes = propTypes;

Members.defaultProps = defaultProps;

export default WithUi(uiProps)(Members);
