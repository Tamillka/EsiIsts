import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';
import styles from './Carousel.module.less';
import Carousel from 'ui/common/carousel';
import PreviousButton from 'main/components/ui/svg/PreviousButton';
import NextButton from 'main/components/ui/svg/NextButton';
import Link from 'core/navigation/link';
import Image from 'ui/media/image';

const propTypes = {
	projects: PropTypes.array,
};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {
		other_offer: 'other_offer',
	};
};

class OffersCarousel extends Component {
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

	render() {
		const { other_offer } = this.props;

		return (
			<div className={styles.block}>
				<Carousel
					items={other_offer}
					pageMode={true}
					multiple={true}
					infinite={false}
					getGridProps={() => ({
						gutter: 32,
						minWidth: 400,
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
						const arrowArray = React.Children.toArray(arrows.props.children);
						const leftArrow = arrowArray[0] || null;
						const rightArrow = arrowArray[2] || null;

						return (
							<div ref={containerRef} className={styles.carouselContainer}>
								<div className={styles.container_wrapper}>
									<div className={styles.firstTitle}>
										Citi līdzīgi piedāvājumi
									</div>
									<div className={classNames.wrapper}>{items}</div>
									<div className={styles.navigation}>
										<div className={styles.arrowLeft}>{leftArrow}</div>
										<div className={styles.dots}>{dots}</div>
										<div className={styles.arrowRight}>{rightArrow}</div>
									</div>
								</div>
							</div>
						);
					}}
					renderItem={({ item, gridItemWidth }) => (
						<div key={item.id} style={{ width: gridItemWidth }}>
							<Link to={item.url} key={item.id} className={styles.box}>
								<div className={styles.image_wrapper}>
									{item.image && item.image.image ? (
										<Image
											className={`${styles.img} ${styles.img2}`}
											src={item.image.image}
										/>
									) : (
										<div className={styles.placeholderImage} />
									)}
									<div className={styles.overlay} />
								</div>
								<div className={styles.text_container}>
									<div className={styles.top}>
										<div className={styles.title}>
											{item.lang_data.meta_title}
										</div>
										<div
											className={styles.description}
											dangerouslySetInnerHTML={{
												__html: item.lang_data.content,
											}}
										/>
									</div>
									<div className={styles.bottom}>
										<div className={styles.more}>
											<svg
												className={styles.svg}
												xmlns="http://www.w3.org/2000/svg"
												width="16"
												height="17"
												viewBox="0 0 16 17"
												fill="none">
												<path
													d="M14 8.94458C14 9.07719 13.9473 9.20437 13.8536 9.29813C13.7598 9.3919 13.6326 9.44458 13.5 9.44458H8.5V14.4446C8.5 14.5772 8.44732 14.7044 8.35355 14.7981C8.25979 14.8919 8.13261 14.9446 8 14.9446C7.86739 14.9446 7.74021 14.8919 7.64645 14.7981C7.55268 14.7044 7.5 14.5772 7.5 14.4446V9.44458H2.5C2.36739 9.44458 2.24021 9.3919 2.14645 9.29813C2.05268 9.20437 2 9.07719 2 8.94458C2 8.81197 2.05268 8.68479 2.14645 8.59103C2.24021 8.49726 2.36739 8.44458 2.5 8.44458H7.5V3.44458C7.5 3.31197 7.55268 3.18479 7.64645 3.09103C7.74021 2.99726 7.86739 2.94458 8 2.94458C8.13261 2.94458 8.25979 2.99726 8.35355 3.09103C8.44732 3.18479 8.5 3.31197 8.5 3.44458V8.44458H13.5C13.6326 8.44458 13.7598 8.49726 13.8536 8.59103C13.9473 8.68479 14 8.81197 14 8.94458Z"
													fill="#FF8166"
												/>
											</svg>
											Uzzini vairāk
										</div>
										<div className={styles.category}>
											{item.category.category_name}
										</div>
									</div>
								</div>
							</Link>
						</div>
					)}
				/>
			</div>
		);
	}
}

OffersCarousel.propTypes = propTypes;

OffersCarousel.defaultProps = defaultProps;

export default WithUi(uiProps)(OffersCarousel);
