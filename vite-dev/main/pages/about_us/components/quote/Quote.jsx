import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from './Quote.module.less';
import Image from 'ui/media/image';

import WithUi from 'hoc/store/ui';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class Quote extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<div className={styles.wrapper}>
				<div className={styles.content}>
					<div className={styles.img}>
						<Image src="/img/ui/media/ilzee.jpg" />
					</div>
					<div className={styles.textBlock}>
						<div className={styles.text}>
							“ Veselība ir pamatvajadzība, kas nodrošina cilvēka labklājību un
							dzīves kvalitāti. Ilgtspējīga veselības pieeja ir būtiska ne tikai
							indivīdiem, bet arī sabiedrībai kopumā, ļaujot nākotnē saglabāt
							veselīgu un dzīvotspējīgu vidi visiem. Rūpējoties par veselību
							šodien, mēs veidojam spēcīgu pamatu rītdienai.Katra cilvēka
							pienākums ir rūpēties par sava ķermeņa un prāta labklājību,
							sabiedības pienākums ir rupēties par tiem, kas paši par sevi
							parūpēties nevar - bērniem.”
						</div>
						<div className={styles.name}>I.Rozīte</div>
					</div>
				</div>
			</div>
		);
	}
}

Quote.propTypes = propTypes;

Quote.defaultProps = defaultProps;

export default WithUi(uiProps)(Quote);
