import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from './Section.module.less';

import WithUi from 'hoc/store/ui';
import SectionLogo from 'main/components/ui/svg/SectionLogo';
// import ContactLogo from 'main/components/ui/svg/ContactLogo';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class Section extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<div
				className={styles.wrapper}
				style={{ backgroundImage: 'url(/img/ui/media/sectionbg.jpg)' }}>
				<div className={styles.overlay} />
				<div className={styles.content}>
					<SectionLogo />
					<div className={styles.desc}>
						Biedrība "Esi īsts" rada drošu, izglītojošu un atbalstošu vidi, kurā
						bērni un jaunieši var attīstīties un plaukt, pievēršot uzmanību gan
						profilaksei, gan esošo problēmu risināšanai.
					</div>
				</div>
			</div>
		);
	}
}

Section.propTypes = propTypes;

Section.defaultProps = defaultProps;

export default WithUi(uiProps)(Section);
