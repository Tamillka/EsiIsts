import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from './Individual.module.less';
import WithUi from 'hoc/store/ui';
import Image from 'ui/media/image';
import Link from 'core/navigation/link';
import Phone from 'main/components/ui/svg/Phone';
import Check from 'main/components/ui/svg/Check';
import Plus from 'main/components/ui/svg/Plus';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class Individual extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<div className={styles.wrapper}>
				<Image
					src="img/ui/media/individual_bg.jpg"
					className={styles.bgImage}
				/>
				<div className={styles.overlay} />
				<div className={styles.content}>
					<div className={styles.left}>
						<div className={styles.block}>
							<div className={styles.heading2}>1 treniņš</div>
							<div className={styles.box}>
								<div className={styles.box1}>
									<div className={styles.heading3}>Individuāli</div>
									<div className={styles.infoBox}>
										<div className={styles.price}>
											<span>25€ </span>/ 1x treniņš
										</div>
										<div className={styles.points}>
											<div className={styles.point}>
												<Check />
												<div className={styles.desc}>Treniņa programma</div>
											</div>
											<div className={styles.point}>
												<Check />
												<div className={styles.desc}>
													Trenera uzraudzība un konsultācija
												</div>
											</div>
										</div>
									</div>
									<Link to="" className={styles.btn2}>
										<Plus />
										<div className={styles.textBtn2}>uzzini vairāk</div>
									</Link>
								</div>
								<div className={styles.box1}>
									<div className={styles.heading3}>Pāru</div>
									<div className={styles.infoBox}>
										<div className={styles.price}>
											<span>30€ </span>/ 1x treniņš
										</div>
										<div className={styles.points}>
											<div className={styles.point}>
												<Check />
												<div className={styles.desc}>Treniņa programma</div>
											</div>
											<div className={styles.point}>
												<Check />
												<div className={styles.desc}>
													Trenera uzraudzība un konsultācija
												</div>
											</div>
										</div>
									</div>
									<Link to="" className={styles.btn2}>
										<Plus />
										<div className={styles.textBtn2}>uzzini vairāk</div>
									</Link>
								</div>
							</div>
						</div>
						<div className={styles.block}>
							<div className={styles.heading2}>Mēneša abonoments</div>
							<div className={styles.box}>
								<div className={styles.box1}>
									<div className={styles.heading3}>Individuāli</div>
									<div className={styles.infoBox}>
										<div className={styles.price}>
											<span>250€ </span>/ mēnesī
										</div>
										<div className={styles.points}>
											<div className={styles.point}>
												<Check />
												<div className={styles.desc}>3x treniņi nedēļā</div>
											</div>
											<div className={styles.point}>
												<Check />
												<div className={styles.desc}>Treniņa programma</div>
											</div>
											<div className={styles.point}>
												<Check />
												<div className={styles.desc}>
													Trenera uzraudzība un konsultācija
												</div>
											</div>
										</div>
									</div>

									<Link to="" className={styles.btn2}>
										<Plus />
										<div className={styles.textBtn2}>uzzini vairāk</div>
									</Link>
								</div>
								<div className={styles.box1}>
									<div className={styles.heading3}>Pāra</div>
									<div className={styles.infoBox}>
										<div className={styles.price}>
											<span>300€ </span>/ mēnesī
										</div>
										<div className={styles.points}>
											<div className={styles.point}>
												<Check />
												<div className={styles.desc}>3x treniņi nedēļā</div>
											</div>
											<div className={styles.point}>
												<Check />
												<div className={styles.desc}>Treniņa programma</div>
											</div>
											<div className={styles.point}>
												<Check />
												<div className={styles.desc}>
													Trenera uzraudzība un konsultācija
												</div>
											</div>
										</div>
									</div>
									<Link to="" className={styles.btn2}>
										<Plus />
										<div className={styles.textBtn2}>uzzini vairāk</div>
									</Link>
								</div>
							</div>
						</div>
					</div>
					<div className={styles.right}>
						<div className={styles.heading}>
							INDIVIDUĀLO TRENIŅU PIEDĀVĀJUMI
						</div>
						<div className={styles.desc}>
							Ir daudz variantu ar Lorem Ipsum teksta fragmentiem, bet lielākajā
							daļā no tiem ir veikti dažāda veida labojumi, piemēram.
						</div>
						<Link to="tel:+37128669924" className={styles.btn}>
							<Phone />
							<div className={styles.textBtn}>+371 28 669 924</div>
						</Link>
					</div>
				</div>
			</div>
		);
	}
}

Individual.propTypes = propTypes;

Individual.defaultProps = defaultProps;

export default WithUi(uiProps)(Individual);
