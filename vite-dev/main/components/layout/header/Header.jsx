import styles from './Header.module.less';
import Link from 'core/navigation/link';
import HeaderLogo from '../../ui/svg/HeaderLogo';
import MenuIcon from '../../ui/svg/MenuIcon';
import MenuIconClose from '../../ui/svg/MenuIconClose';
import FacebookBlack from '../../ui/svg/FacebookBlack';
import InstagramBlack from '../../ui/svg/InstagramBlack';
import TikTokBlack from '../../ui/svg/TikTokBlack';
import { useEffect, useState } from 'react';

export const Header = () => {
	const pathname = window.location.pathname;
	const forceScrolled =
		pathname.includes('blog_entry') || pathname.includes('offer_entry');

	const [isScrolled, setIsScrolled] = useState(
		forceScrolled || pathname !== '/',
	);
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const toggleMenu = () => {
		setIsMenuOpen(!isMenuOpen);
	};

	const [hasAdminHeader, setHasAdminHeader] = useState(false);

	useEffect(() => {
		const checkAdmin = () => {
			const el = document.querySelector('#admin-header');
			if (el) {
				const style = window.getComputedStyle(el);
				const isVisible =
					style.display !== 'none' &&
					style.visibility !== 'hidden' &&
					style.opacity !== '0';
				setHasAdminHeader(isVisible);
			} else {
				setHasAdminHeader(false);
			}
		};

		checkAdmin();

		const observer = new MutationObserver(checkAdmin);
		observer.observe(document.body, { childList: true, subtree: true });

		return () => observer.disconnect();
	}, []);
	const effectiveTop = hasAdminHeader && !isScrolled ? '50px' : '0px';

	useEffect(() => {
		if (forceScrolled) {
			setIsScrolled(true);
			return;
		}

		const handleScroll = () => {
			const scrollPosition = window.scrollY;
			setIsScrolled(scrollPosition > 10);
		};

		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, [forceScrolled]);

	return (
		<div
			style={{ top: effectiveTop }}
			className={`${styles.header} 
    ${isMenuOpen ? styles.menuOpen : ''} 
    ${isScrolled ? styles.scrolled : ''}`}>
			<div className={styles.content}>
				<div className={styles.left}>
					<HeaderLogo />
				</div>
				<div className={styles.right}>
					<div
						className={`${styles.menuIcon} ${
							isScrolled || isMenuOpen ? styles.dark : ''
						}`}
						onClick={toggleMenu}>
						{isMenuOpen ? <MenuIconClose /> : <MenuIcon />}
					</div>
					<div
						className={`${styles.navigation} ${isMenuOpen ? styles.open : ''}`}>
						<div className={styles.nav}>
							<Link to={_g.getMainUrl(true) + 'home'}>
								<div className={styles.linkText}>Sākums</div>
							</Link>
							<Link to={_g.getMainUrl(true) + 'par-mums'}>
								<div className={styles.linkText}>Par mums</div>
							</Link>
							<Link to={_g.getMainUrl(true) + 'mes-piedavajam'}>
								<div className={styles.linkText}>Mēs piedāvājam</div>
							</Link>
							<Link to={_g.getMainUrl(true) + 'paveiktais'}>
								<div className={styles.linkText}>Paveiktais</div>
							</Link>
							<Link to={_g.getMainUrl(true) + 'ziedot'} className={styles.btn}>
								<div className={styles.textBtn}>Ziedot</div>
							</Link>
						</div>
						<div className={styles.icons}>
							<Link to="">
								<FacebookBlack />
							</Link>
							<Link to="">
								<InstagramBlack />
							</Link>
							<Link to="">
								<TikTokBlack />
							</Link>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
export default Header;
