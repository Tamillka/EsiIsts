import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from './BlogEntry.module.less';

import WithUi from 'hoc/store/ui';
import CalendarIcon from 'main/components/ui/svg/CalendarIcon';
import LocationIcon from 'main/components/ui/svg/LocationIcon';
import Location from 'main/components/ui/svg/Location';
import Link from 'core/navigation/link';
import Other from './other_blogs/Other';
import Contacts from '../home/components/contacts/Contacts';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {
		blog: 'blog',
	};
};

class BlogEntry extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		const { blog } = this.props;
		console.log(blog);

		return (
			<div className={styles.main}>
				<div className={styles.wrapper}>
					<div className={styles.content}>
						<div className={styles.back}>
							<Link
								to={_g.getMainUrl(true) + './paveiktais'}
								className={styles.topButton}>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="16"
									height="17"
									viewBox="0 0 16 17"
									fill="none">
									<path
										d="M8.00016 14.2778L8.94016 13.3378L5.22016 9.61116L13.3335 9.61117L13.3335 8.27783L5.22016 8.27783L8.94016 4.55117L8.00016 3.61117L2.66683 8.9445L8.00016 14.2778Z"
										fill="#182223"
									/>
								</svg>
								<div className={styles.text2}>Atpakaļ</div>
							</Link>
						</div>
						<div className={styles.info}>
							<div className={styles.top}>
								<div className={styles.block}>
									<CalendarIcon />
									<div className={styles.text}>{blog.period}</div>
								</div>
								<div className={styles.block}>
									<Location />
									<div className={styles.text}>{blog.location}</div>
								</div>
							</div>
							<div className={styles.heading}>{blog.name}</div>
							<div className={styles.text2}>{blog.description}</div>
						</div>
						{Array.isArray(blog.images) && blog.images.length > 0 && (
							<div className={styles.gallery}>
								{blog.images.map((img, index) => (
									<img
										key={index}
										src={img.image}
										alt={`image-${index}`}
										className={styles.galleryImage}
									/>
								))}
							</div>
						)}
					</div>
				</div>
				<Other currentId={blog.id} />
				<Contacts />
			</div>
		);
	}
}

BlogEntry.propTypes = propTypes;

BlogEntry.defaultProps = defaultProps;

export default WithUi(uiProps)(BlogEntry);
