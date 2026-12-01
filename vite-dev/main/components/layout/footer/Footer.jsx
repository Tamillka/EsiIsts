import AteLogo from 'main/components/ui/svg/ateLogo';
import styles from './Footer.module.less';
import Link from 'core/navigation/link';
import AteTelWhite from 'main/components/ui/svg/AteTelWhite';
import AteMailWhite from 'main/components/ui/svg/AteMailWhite';
import AteBottomLogo from 'main/components/ui/svg/AteBottomLogo';

const Footer = () => {
	return (
		<footer className={styles.wrapper}>
			<div className={styles.container}>
				<div className={styles.footerTop}>
					<div className={styles.topContent}>
						<div className={styles.leftTop}>
							<AteLogo />
							<div className={styles.nav}>
								<Link to="">
									<div className={styles.linkText}>Par mani</div>
								</Link>
								<Link to="">
									<div className={styles.linkText}>Treniņu programmas</div>
								</Link>
								<Link to="">
									<div className={styles.linkText}>Video treniņi</div>
								</Link>
								<Link to="">
									<div className={styles.linkText}>Kontakti</div>
								</Link>
							</div>
						</div>
						<div className={styles.lineHidden} />
						<div className={styles.rightTop}>
							<div className={styles.heading}>Piesakies jau šodien:</div>
							<div className={styles.contacts}>
								<Link to="tel:+37129000000" className={styles.contact}>
									<AteTelWhite />
									<div className={styles.linkText1}>+371 29000000</div>
								</Link>
								<Link to="mailto:info@atefit.lv" className={styles.contact}>
									<AteMailWhite />
									<div className={styles.linkText1}>info@atefit.lv</div>
								</Link>
							</div>
						</div>
					</div>
					<div className={styles.line} />
				</div>
				<div className={styles.footerBottom}>
					<div className={styles.leftBottom}>
						<Link to={_g.getMainUrl(true) + 'privatumu-politika'}>
							<div className={styles.textPrivacy}>Privātuma politika</div>
						</Link>
						<div className={styles.textCopy}>
							© 2025 SIA “AteFIT”. All rights reserved.
						</div>
					</div>
					<div className={styles.rightBottom}>
						<AteBottomLogo />
						<div className={styles.text}>
							SIA “AteFIT” noslēdza ar LIAA līgumu Nr. 17.2-5-N-2024/687 par
							atbalsta saņemšanu pasākuma Latvijas Atveseļošanas un noturības
							mehānisma plāna 2. komponentes “Digitālā transformācija" ietvaros,
							ko finansē Eiropas Savienība.
						</div>
					</div>
					<div className={styles.textCopyHidden}>
						© 2025 SIA “AteFIT”. All rights reserved.
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
