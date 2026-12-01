import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from './AboutUs.module.less';
import WithUi from 'hoc/store/ui';
import Image from 'ui/media/image';
import Link from 'core/navigation/link';
import Facts from '../about_us_facts/Facts.jsx';

import Editable from 'cms/editable';
const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {
		content: {
			aboutcontent: {
				langData: 'langData',
				media: {
					images: 'images',
				},
			},
		},
		images: {
			38: 'image',
		},
	};
};

const AboutUs = ({ langData, image }) => {
	// console.log(props);
	return (
		<div className={styles.wrapper}>
			<div className={styles.container}>
				<Editable
					edit={{
						name: 'aboutcontent',
					}}>
					<div className={styles.block}>
						<div className={styles.img}>
							<Image src={image.image} />
						</div>
						<div className={styles.column}>
							<div className={styles.textBlock}>
								<div className={styles.heading}>{langData.title}</div>
								<div className={styles.desc}>{langData.desc1}</div>
								<div className={styles.desc}>{langData.desc2}</div>
							</div>
							<Link
								to={_g.getMainUrl(true) + 'par-mums'}
								className={styles.btn}>
								<div className={styles.textBtn}>Uzzini vairāk</div>
							</Link>
						</div>
					</div>
				</Editable>
				<Facts />
			</div>
		</div>
	);
};

AboutUs.propTypes = propTypes;

AboutUs.defaultProps = defaultProps;

export default WithUi(uiProps)(AboutUs);
