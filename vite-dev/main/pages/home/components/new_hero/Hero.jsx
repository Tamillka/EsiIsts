import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from './Hero.module.less';
import WithUi from 'hoc/store/ui';
import Link from 'core/navigation/link';
import Phone from 'main/components/ui/svg/Phone';
import Image from 'ui/media/image';
import Plus from 'main/components/ui/svg/Plus';
import Facts from '../new_facts/Facts';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class Hero extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<div className={styles.wrapper}>
				<div className={styles.container}>
					<Image src="img/ui/media/hero_bg_new.jpg" className={styles.bgImg} />
					<div className={styles.overlay} />
					<div className={styles.wrapper1}>
						<div className={styles.content}>
							<div className={styles.infoBox}>
								<div className={styles.heading}>
									FITNESA TRENIŅI <br />
									LIEPĀJĀ
								</div>
								<div className={styles.desc}>
									Čau, mani sauc Arnis Ate un šī ir mana mājas lapa ATEFIT, kurā
									tev ir iespēja iegādāties treniņu programmas, pieteikties uz
									individuālajiem treniņiem vai pieteikties uz konsultāciju, lai
									pārrunātu kādas programmas neskaidrības vai kuru programmu
									labāk izvēlēties.
								</div>
								<Link to="tel:+37128669924" className={styles.btn}>
									<Phone />
									<div className={styles.textBtn}>+371 28 669 924</div>
								</Link>
							</div>
							<div className={styles.personBox}>
								<div className={styles.personBlock}>
									<div className={styles.img}>
										<Image
											src="/img/ui/media/AteFit.png"
											className={styles.image}
										/>
									</div>
									<div className={styles.block}>
										<div className={styles.name}>
											<div className={styles.heading1}>Arnis</div>
										</div>
										<div className={styles.name}>
											<div className={styles.heading1}>Ate</div>
										</div>
									</div>
									<div className={styles.nameHidden}>
										<div className={styles.heading1}>Arnis Ate</div>
									</div>
								</div>
								<Link to="" className={styles.btn2}>
									<Plus />
									<div className={styles.textBtn2}>Uzzini vairāk</div>
								</Link>
							</div>
						</div>
					</div>
				</div>
				<div className={styles.container1}>
					<Facts />
				</div>
			</div>
		);
	}
}

Hero.propTypes = propTypes;

Hero.defaultProps = defaultProps;

export default WithUi(uiProps)(Hero);
