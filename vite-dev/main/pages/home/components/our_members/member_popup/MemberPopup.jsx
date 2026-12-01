import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import styles from './MemberPopup.module.less';
import Image from 'ui/media/image';
import Link from 'core/navigation/link';
import MemberFac from 'main/components/ui/svg/MemberFac';
import MemberInst from 'main/components/ui/svg/MemberInst';
import MemberTikTok from 'main/components/ui/svg/MemberTikTok';
import MemberLinked from 'main/components/ui/svg/MemberLinked';

import WithUi from 'hoc/store/ui';
import ClosePopup from 'main/components/ui/svg/ClosePopup';

const propTypes = {
	image: PropTypes.string,
	name: PropTypes.string,
	surname: PropTypes.string,
	role: PropTypes.string,
	quote: PropTypes.string,
	facebook_link: PropTypes.string,
	instagram_link: PropTypes.string,
	tiktok_link: PropTypes.string,
	linkedin_link: PropTypes.string,
};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

class MemberPopup extends Component {
	render() {
		const {
			image,
			name,
			surname,
			role,
			quote,
			facebook_link,
			instagram_link,
			tiktok_link,
			linkedin_link,
			close,
		} = this.props;

		return (
			<div className={styles.content}>
				<Image src={image} className={styles.image} />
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
					<div className={styles.block}>
						<div className={styles.heading}>
							{name} {surname}
						</div>
						<div className={styles.text}>{role}</div>
						<div className={styles.divider} />
						<div className={styles.quote}>{quote}</div>
					</div>
				</div>
				<div onClick={this.props.close}>
					<ClosePopup />
				</div>
			</div>
		);
	}
}

MemberPopup.propTypes = propTypes;

MemberPopup.defaultProps = defaultProps;

export default WithUi(uiProps)(MemberPopup);
