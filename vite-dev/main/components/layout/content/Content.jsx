import WithUi from 'hoc/store/ui';
import { get } from 'lodash-es';
import PrivacyPolicy from 'main/info_pages/privacy_policy/PrivacyPolicy';
import HomePage from 'main/pages/home/HomePage';
import AboutUsPage from 'main/pages/about_us/AboutUsPage';
import DonePage from 'main/pages/have_done/DonePage';
import PropTypes from 'prop-types';
import BlogEntry from 'main/pages/blog_entry/BlogEntry';
import Ziedojums from 'main/pages/ziedojums/Ziedojums';
import OfferPage from 'main/pages/offer/OfferPage';
import OfferEntryPage from 'main/pages/offer_entry/OfferEntryPage';

const uiProps = (ownProps) => {
	return {
		Page: {
			current: 'current',
		},
	};
};

function Content(props) {
	const { current } = props;

	const pageRenderer = {
		home: <HomePage />,
		about_us: <AboutUsPage />,
		have_done: <DonePage />,
		donation: <Ziedojums />,
		blog_entry: <BlogEntry />,
		offer: <OfferPage />,
		offer_entry: <OfferEntryPage />,
		//privacy pages
		privacy_policy: <PrivacyPolicy />,
	};

	const page = get(pageRenderer, current, null);

	return (
		<div className="flex-grow flex-shrink w-full">{page ?? 'wrong page'}</div>
	);
}

Content.propTypes = {
	current: PropTypes.any,
};

Content.defaultProps = {
	current: 'home',
};

export default WithUi(uiProps)(Content);
