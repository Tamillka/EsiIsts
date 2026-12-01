import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from './Facts.module.less';
import FactIcon from 'main/components/ui/svg/FactIcon';
import WithUi from 'hoc/store/ui';

import { head } from 'lodash-es';

import Editable from 'cms/editable';
const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {
		content: {
			factscontent: {
				langData: 'langData',
			},
		},
	};
};

const Facts = ({ langData }) => {
	return (
		<Editable
			edit={{
				name: 'factscontent',
			}}>
			<div className={styles.block}>
				<div className={styles.fact}>
					<div className={styles.icon}>
						<FactIcon />
					</div>
					<div className={styles.info}>
						<div className={styles.heading}>{langData.title1}</div>
						<div className={styles.text}>{langData.desc1}</div>
					</div>
				</div>
				<div className={styles.fact}>
					<div className={styles.icon}>
						<FactIcon />
					</div>
					<div className={styles.info}>
						<div className={styles.heading}>{langData.title2}</div>
						<div className={styles.text}>{langData.desc2}</div>
					</div>
				</div>
				<div className={styles.fact}>
					<div className={styles.icon}>
						<FactIcon />
					</div>
					<div className={styles.info}>
						<div className={styles.heading}>{langData.title3}</div>
						<div className={styles.text}>{langData.desc3}</div>
					</div>
				</div>
				<div className={styles.fact}>
					<div className={styles.icon}>
						<FactIcon />
					</div>
					<div className={styles.info}>
						<div className={styles.heading}>{langData.title4}</div>
						<div className={styles.text}>{langData.desc4}</div>
					</div>
				</div>
			</div>
		</Editable>
	);
};

Facts.propTypes = propTypes;

Facts.defaultProps = defaultProps;

export default WithUi(uiProps)(Facts);
