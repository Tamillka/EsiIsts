import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from './Donation.module.less';
import Link from 'core/navigation/link';
import WithUi from 'hoc/store/ui';
import DonationIcon from 'main/components/ui/svg/DonationIcon';
import Editable from 'cms/editable';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {
		content: {
			donationcontent: {
				langData: 'langData',
			},
		},
	};
};

const Donation = ({ langData }) => {
	return (
		<div className={styles.wrapper}>
			<div className={styles.block}>
				<Editable
					edit={{
						name: 'donationcontent',
					}}>
					<div className={styles.info}>
						<div className={styles.heading}>{langData.title}</div>
						<div className={styles.text}>{langData.desc1}</div>
						<div className={styles.text}>{langData.desc2}</div>
						<Link to={_g.getMainUrl(true) + 'ziedot'} className={styles.btn}>
							<div className={styles.textBtn}>Uzzini vairāk</div>
						</Link>
					</div>
				</Editable>
				<DonationIcon />
			</div>
		</div>
	);
};

Donation.propTypes = propTypes;

Donation.defaultProps = defaultProps;

export default WithUi(uiProps)(Donation);
