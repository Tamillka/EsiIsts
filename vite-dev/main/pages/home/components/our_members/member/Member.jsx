import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from './Member.module.less';
import Image from 'ui/media/image';
import MemberPopup from '../member_popup/MemberPopup';

import WithUi from 'hoc/store/ui';
import Link from 'core/navigation/link';
import PlusIcon from 'main/components/ui/svg/PlusIcon';
import MemberFac from 'main/components/ui/svg/MemberFac';
import MemberInst from 'main/components/ui/svg/MemberInst';
import MemberTikTok from 'main/components/ui/svg/MemberTikTok';
import MemberLinked from 'main/components/ui/svg/MemberLinked';

const propTypes = {
	name: PropTypes.string,
	surname: PropTypes.string,
	role: PropTypes.string,
	quote: PropTypes.string,
	facebook_link: PropTypes.string,
	instagram_link: PropTypes.string,
	tiktok_link: PropTypes.string,
	linkedin_link: PropTypes.string,
	image: PropTypes.string,
};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class Member extends Component {
	constructor(props) {
		super(props);
		this.handleOpenPopup = this.handleOpenPopup.bind(this);
	}

	handleOpenPopup() {
		const {
			name,
			surname,
			role,
			quote,
			facebook_link,
			instagram_link,
			tiktok_link,
			linkedin_link,
			image,
		} = this.props;

		const close = () => closePopup({ name: 'universal', level: 1 });

		openPopup({
			name: 'universal',
			component: MemberPopup,
			data: {
				name,
				surname,
				role,
				image,
				quote,
				facebook_link,
				instagram_link,
				tiktok_link,
				linkedin_link,
				close,
			},
			settings: {
				useOverlayPopup: false,
				level: 1,
				verticalAlign: 'middle',
				hideOnOverlayClick: true,
				showCloseControl: false,
				maxWidth: '900px',
				showHeader: false,
				ContentProps: {
					classNames: {
						wrapper: styles['content'],
					},
					noHeader: true,
					noPadding: true,
				},
				closeOnEsc: true,
			},
		});
	}

	render() {
		const {
			name,
			surname,
			role,
			quote,
			facebook_link,
			instagram_link,
			tiktok_link,
			linkedin_link,
			image,
		} = this.props;
		return (
			<div className={styles.block}>
				{console.log(this.props)}
				<div className={styles.img}>
					<Image src={image} className={styles.image} />
				</div>
				<div className={styles.wrapper}>
					<div className={styles.infoBlock}>
						<div className={styles.info}>
							<div className={styles.icons}>
								<Link to={facebook_link}>
									<MemberFac />
								</Link>
								<Link to={instagram_link}>
									<MemberInst />
								</Link>
								<Link to={tiktok_link}>
									<MemberTikTok />
								</Link>
								<Link to={linkedin_link}>
									<MemberLinked />
								</Link>
							</div>
							<div className={styles.heading1}>
								{name} {surname}
							</div>
							<div className={styles.desc}>{role}</div>
						</div>
						<button onClick={this.handleOpenPopup} className={styles.flexBtn}>
							<PlusIcon />
							<div className={styles.textBtn}>Uzzini vairāk</div>
						</button>
					</div>
				</div>
			</div>
		);
	}
}
Member.propTypes = propTypes;

Member.defaultProps = defaultProps;

export default WithUi(uiProps)(Member);
