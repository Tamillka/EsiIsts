import React, { PureComponent as Component } from 'react';
import styles from './About.module.less';
import Image from 'ui/media/image';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class About extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<div className={styles.wrapper}>
				<div className={styles.content}>
					<div className={styles.img}>
						<Image src="/img/ui/media/about.jpg" />
					</div>
					<div className={styles.textBlock}>
						<div className={styles.heading}>Kas mēs esam?</div>
						<div className={styles.desc}>
							<div className={styles.text}>
								Biedrība ESI īsts ir sabiedriskā labuma organizācija, kas
								darbojas kopš 2023. gada. Organizācijas mērķis ir veicināt bērnu
								un jauniešu vispārējo  veselību, fokusējoties kā uz  fizisko tā
								mentālo labklājību. 
							</div>
							<div className={styles.text}>
								Galveno akcentu piešķiram profilaksei, palīdzot jauniešiem
								izstrādāt veselīgas rutīnas un disciplīnu, kā arī attīstīt
								pašregulācijas prasmes un rituālus, kas veido viņu ikdienu tā,
								lai efektīvi novērstu potenciālās mentālās un fiziskās veselības
								problēmas.
							</div>
							<div className={styles.text}>
								Papildus tam mūsu organizācija sniedz atbalstu bērniem, 
								jauniešiem un ģimenēm, kas jau ir saskārušies ar dažādām
								veselības un citām grūtībām. Sadarbojamies ar bērniem un
								jauniešiem, kuriem ir dažādas sarežģitas situācijas mācību un
								/vai uzvedības jautājumos, tāpat ir novērotas fiziskās un/vai
								mentālās veselības problēmas, kuras ilgtermiņā nerisinot varētu
								progresēt veidojoties par nopietnām problēmām.
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	}
}

About.propTypes = propTypes;

About.defaultProps = defaultProps;

export default WithUi(uiProps)(About);
