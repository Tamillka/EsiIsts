import Hero from './components/hero/Hero';
import Members from '../home/components/our_members/Members';
import Contacts from '../home/components/contacts/Contacts';
import About from './components/about/About';
import Section from './components/section/Section';
import Quote from './components/quote/Quote';

export const AboutUsPage = () => {
	return (
		<>
			<Hero />
			<About />
			<Section />
			<Quote />
			<Members />
			<Contacts />
		</>
	);
};
export default AboutUsPage;
