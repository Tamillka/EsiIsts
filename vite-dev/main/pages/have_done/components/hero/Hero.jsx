import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from './Hero.module.less';
import WithUi from 'hoc/store/ui';

const uiProps = () => ({});

class Hero extends Component {
	render() {
		const { backgroundImage, heading, text } = this.props;

		return (
			<div
				className={styles.wrapper}
				style={{ backgroundImage: `url(${backgroundImage})` }}>
				<div className={styles.overlay} />
				<div className={styles.content}>
					<div className={styles.heading}>{heading}</div>
					<div className={styles.text}>{text}</div>
				</div>
			</div>
		);
	}
}

Hero.propTypes = {
	backgroundImage: PropTypes.string.isRequired,
	heading: PropTypes.string.isRequired,
	text: PropTypes.string.isRequired,
};

Hero.defaultProps = {
	backgroundImage: '/img/ui/media/done_bg.jpg',
	heading: 'Paveiktais',
	text: 'Bet lielākajā daļā no tiem ir veikti dažāda veida labojumi, piemēram, humoristiski iespraudumi vai nejauši vārdi, kas pat aptuveni nav līdzīgi latīņu valodai.',
};

export default WithUi(uiProps)(Hero);
