import Hero from './components/new_hero/Hero';
import AboutUs from './components/about_us/AboutUs';
import Donation from './components/donations/Donation';
import Contacts from './components/contacts/Contacts';
import Members from './components/our_members/Members';
import HaveDone from './components/have_done/HaveDone';
import OffersSection from './components/offers/OffersSection';
import styles from './HomePage.module.less';
import Individual from './components/individual/Individual';

export const HomePage = () => {
	return (
		<>
			{/* <Hero /> */}
			{/* <AboutUs />
			<OffersSection />
			<HaveDone />
			<Members />
			<Donation />
			<Contacts /> */}
			<Hero />
			<Individual />
		</>
	);
};
export default HomePage;
