const menu = [];

const baseName = '/administration';

menu.push({
	name: 'users',
	title: 'Users',
	url: baseName + '/users',
	icon: _g.getMainUrl() + 'assets/icons/users.svg',
});

menu.push({
	name: 'translations',
	title: 'Translations',
	url: baseName + '/translations',
	icon: _g.getMainUrl() + 'assets/icons/translations.svg',
});

menu.push({
	name: 'metadata',
	title: 'Page meta tags',
	url: baseName + '/metadata',
	icon: _g.getMainUrl() + 'assets/icons/book.svg',
});

menu.push({
	name: 'settings',
	title: 'Settings',
	url: baseName + '/settings',
	icon: _g.getMainUrl() + 'assets/icons/cog.svg',
});

menu.push({
	name: 'members',
	title: 'Komandas dalībnieki',
	url: baseName + '/members',
	icon: _g.getMainUrl() + 'assets/icons/users.svg',
});

menu.push({
	name: 'blogs',
	title: 'Blogi',
	url: baseName + '/blogs',
	icon: _g.getMainUrl() + 'assets/icons/users.svg',
});

menu.push({
	name: 'newsletter',
	title: 'Ziņas',
	url: baseName + '/newsletter',
	icon: _g.getMainUrl() + 'assets/icons/users.svg',
});

menu.push({
	name: 'orders',
	title: 'Orders',
	url: baseName + '/orders',
	icon: _g.getMainUrl() + 'assets/icons/users.svg',
});

menu.push({
	name: 'offers_categories',
	title: 'Piedāvājuma kategorijas',
	url: baseName + '/offers_categories',
	icon: _g.getMainUrl() + 'assets/icons/users.svg',
});

menu.push({
	name: 'offers',
	title: 'Piedāvājumi',
	url: baseName + '/offers',
	icon: _g.getMainUrl() + 'assets/icons/users.svg',
});

menu.push({
	name: 'submissions',
	title: 'Pieteikumi',
	url: baseName + '/submissions',
	icon: _g.getMainUrl() + 'assets/icons/users.svg',
});

export default menu;
