import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';
import UsersPage from 'admin/pages/users';
import TranslationsPage from 'admin/pages/translations';
import MetaDataPage from 'admin/pages/meta_data';
import SettingsPage from 'admin/pages/settings';
import MembersPage from 'admin/pages/members';
import BlogsPage from 'admin/pages/blogs';
import NewsletterPage from 'admin/pages/newsletter';
import Route from 'core/navigation/Route';
import Switch from 'core/navigation/Switch';
import OrdersPage from 'admin/pages/orders';
import OffersCategoriesPage from 'admin/pages/offers_categories';
import OffersPage from 'admin/pages/offers';
import SubmissionsPage from 'admin/pages/submissions';

const propTypes = {};

const defaultProps = {};

class Content extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<Switch>
				<Route
					path="/administration/translations"
					component={TranslationsPage}
				/>
				<Route path="/administration/settings" component={SettingsPage} />
				<Route path="/administration/metadata" component={MetaDataPage} />
				<Route path="/administration/users" component={UsersPage} />
				<Route path="/administration/members" component={MembersPage} />
				<Route path="/administration/blogs" component={BlogsPage} />
				<Route path="/administration/newsletter" component={NewsletterPage} />
				<Route path="/administration/orders" component={OrdersPage} />
				<Route
					path="/administration/offers_categories"
					component={OffersCategoriesPage}
				/>
				<Route path="/administration/offers" component={OffersPage} />
				<Route path="/administration/submissions" component={SubmissionsPage} />
				<Route path="/administration" component={MembersPage} />
			</Switch>
		);
	}
}

Content.propTypes = propTypes;

Content.defaultProps = defaultProps;

export default Content;
