import { useEffect, useState } from 'react';
import styles from './Hero.module.less';
import Link from 'core/navigation/link';
import WatsappIcon from 'main/components/ui/svg/WatsappIcon';
import PreviousButton from 'main/components/ui/svg/PreviousButton';
import NextButton from 'main/components/ui/svg/NextButton';
import FacebookWhite from 'main/components/ui/svg/FacebookWhite';
import InstagramWhite from 'main/components/ui/svg/InstagramWhite';
import TikTokWhite from 'main/components/ui/svg/TikTokWhite';
import WithUi from 'hoc/store/ui';

import Editable from 'cms/editable';

const uiProps = (ownProps) => {
	return {
		content: {
			mainherocontent: {
				langData: 'langData',
			},
		},
	};
};

const Hero = ({ langData }) => {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [isAnimating, setIsAnimating] = useState(false);
	const images = [
		'url(/img/ui/media/slideshow1.jpg)',
		'url(/img/ui/media/slideshow2.jpg)',
		'url(/img/ui/media/slideshow3.jpg)',
	];

	useEffect(() => {
		if (isAnimating) return;
		const interval = setInterval(() => {
			changeImage((currentIndex + 1) % images.length);
		}, 5000);
		return () => clearInterval(interval);
	}, [currentIndex, isAnimating]);

	const changeImage = (newIndex) => {
		if (isAnimating) return;
		setIsAnimating(true);
		setCurrentIndex(newIndex);
		setTimeout(() => setIsAnimating(false), 1000);
	};

	const previousImage = () =>
		changeImage((currentIndex - 1 + images.length) % images.length);
	const nextImage = () => changeImage((currentIndex + 1) % images.length);
	const selectImage = (index) => changeImage(index);

	return (
		<div
			className={styles.wrapper}
			style={{
				backgroundImage: images[currentIndex],
				backgroundPosition: 'center',
			}}>
			<div className={styles.overlay} />
			<div className={styles.slideShow}>
				<div className={styles.content}>
					<div className={styles.container}>
						<div className={styles.columns}>
							<Editable
								edit={{
									name: 'mainherocontent',
								}}>
								<div className={styles.column}>
									<div className={styles.heading}>
										<span className={styles.bold}>esi </span>īsts
									</div>
									<div className={styles.text}>{langData.desc}</div>
								</div>
								<div className={styles.btns}>
									<Link to={_g.getMainUrl(true) + 'mes-piedavajam'}>
										<div className={styles.textBtn}>Mēs piedāvājam</div>
									</Link>
									<Link to="tel:+37126158090" className={styles.flexBtn}>
										<WatsappIcon />
										<div className={styles.textBtn}>+371 26 158 090</div>
									</Link>
								</div>
							</Editable>
						</div>
						<div className={styles.icons}>
							<Link to="">
								<FacebookWhite />
							</Link>
							<Link to="">
								<InstagramWhite />
							</Link>
							<Link to="">
								<TikTokWhite />
							</Link>
						</div>
					</div>
				</div>
				<div className={styles.frame}>
					<div className={styles.container1}>
						<div className={styles.arrows}>
							<div
								className={`${styles.arrowprevious} ${currentIndex === 0 ? styles.inactiveArrow : ''}`}
								onClick={previousImage}>
								<PreviousButton />
							</div>
							<div
								className={`${styles.arrownext} ${currentIndex === images.length - 1 ? styles.inactiveArrow : ''}`}
								onClick={nextImage}>
								<NextButton />
							</div>
						</div>
						<div className={styles.right}>
							{images.map((_, index) => (
								<span
									key={index}
									className={styles.ellipse}
									style={{
										backgroundColor: index === currentIndex ? '#FFF' : '#666',
									}}
									onClick={() => selectImage(index)}
								/>
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default WithUi(uiProps)(Hero);
