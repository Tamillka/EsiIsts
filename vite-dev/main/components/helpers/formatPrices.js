export default (price) => {
	price = parseFloat(price);
	return price
		.toLocaleString('lv-LV', {
			style: 'currency',
			currency: 'EUR',
		})
		.replace(/\,/, '.');
};
