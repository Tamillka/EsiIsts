const popups = {};

/*
 * UserPopup
 */
import UserPopup, { settings as UserPopupSettings } from 'admin/popups/user';
popups[UserPopupSettings.name] = {
	popup: UserPopup,
	settings: UserPopupSettings,
};

/*
 * TranslationPopup
 */
import TranslationPopup, {
	settings as TranslationPopupSettings,
} from 'admin/popups/translation';
popups[TranslationPopupSettings.name] = {
	popup: TranslationPopup,
	settings: TranslationPopupSettings,
};

/*
 * MetaDataPopup
 */
import MetaDataPopup, {
	settings as MetaDataPopupSettings,
} from 'admin/popups/meta_data';
popups[MetaDataPopupSettings.name] = {
	popup: MetaDataPopup,
	settings: MetaDataPopupSettings,
};

//<editor-fold defaultstate="collapsed" desc="CMS popups">
/*
 * ChangePasswordPopup
 */
import ChangePasswordPopup, {
	settings as ChangePasswordPopupSettings,
} from 'admin/popups/extra/change_password';
popups[ChangePasswordPopupSettings.name] = {
	popup: ChangePasswordPopup,
	settings: ChangePasswordPopupSettings,
};
// /*
//  * CMSPopup
//  */
// import CMSPopup, { settings as CMSPopupSettings } from 'admin/popups/cms';
// popups[CMSPopupSettings.name] = {
// 	popup: CMSPopup,
// 	settings: CMSPopupSettings,
// };
// //</editor-fold>

/*
 * UserPopup
 */
import MemberPopup, {
	settings as MemberPopupSettings,
} from 'admin/popups/members';
popups[MemberPopupSettings.name] = {
	popup: MemberPopup,
	settings: MemberPopupSettings,
};

import BlogPopup, { settings as BlogPopupSettings } from 'admin/popups/blogs';
popups[BlogPopupSettings.name] = {
	popup: BlogPopup,
	settings: BlogPopupSettings,
};

// orders popup

import OrdersPopup, {
	settings as OrdersPopupSettings,
} from 'admin/popups/order';
popups[OrdersPopupSettings.name] = {
	popup: OrdersPopup,
	settings: OrdersPopupSettings,
};

/*
 * OffersCategoriesPopup
 */
import OffersCategoryPopup, {
	settings as OffersCategoryPopupSettings,
} from 'admin/popups/offers_categories';
popups[OffersCategoryPopupSettings.name] = {
	popup: OffersCategoryPopup,
	settings: OffersCategoryPopupSettings,
};

/*
 * OfferPopup
 */
import OfferPopup, {
	settings as OfferPopupSettings,
} from 'admin/popups/offers';
popups[OfferPopupSettings.name] = {
	popup: OfferPopup,
	settings: OfferPopupSettings,
};

export default popups;
