import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from './Facts.module.less';
import WithUi from 'hoc/store/ui';
import FactsDecoration from 'main/components/ui/svg/FactsDecoration';
import Image from 'ui/media/image';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class Facts extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<div className={styles.content}>
				<Image src="img/ui/media/gires.png" className={styles.img2} />
				<div className={styles.block}>
					<div className={styles.heading}>
						samazini
						<br />
						svaru
					</div>
					<div className={styles.desc}>
						Ir daudz variantu ar Lorem Ipsum teksta fragmentiem, bet lielākajā
						daļā no tiem ir veikti dažāda veida labojumi, piemēram, humoristiski
						iespraudumi vai nejauši vārdi, kas pat aptuveni nav līdzīgi latīņu
						valodai.
					</div>
					<FactsDecoration />
				</div>
				<div className={styles.block}>
					<div className={styles.heading}>
						audzē
						<br />
						muskuļus
					</div>
					<div className={styles.desc}>
						Ir daudz variantu ar Lorem Ipsum teksta fragmentiem, bet lielākajā
						daļā no tiem ir veikti dažāda veida labojumi, piemēram, humoristiski
						iespraudumi vai nejauši vārdi, kas pat aptuveni nav līdzīgi latīņu
						valodai.
					</div>
					<FactsDecoration />
				</div>
				<div className={styles.block}>
					<div className={styles.heading}>
						uzlabo
						<br />
						veselību
					</div>
					<div className={styles.desc}>
						Ir daudz variantu ar Lorem Ipsum teksta fragmentiem, bet lielākajā
						daļā no tiem ir veikti dažāda veida labojumi, piemēram, humoristiski
						iespraudumi vai nejauši vārdi, kas pat aptuveni nav līdzīgi latīņu
						valodai.
					</div>
					<FactsDecoration />
				</div>
			</div>
		);
	}
}

Facts.propTypes = propTypes;

Facts.defaultProps = defaultProps;

export default WithUi(uiProps)(Facts);
