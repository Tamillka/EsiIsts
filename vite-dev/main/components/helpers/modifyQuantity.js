import { clone } from 'lodash-es';

export default (
	type = 'add',
	maxQuantity,
	componentRef,
	callBack = () => {},
) => {
	let quantity = clone(componentRef.state.quantity);

	if (type === 'add' && quantity < maxQuantity) {
		quantity = ++quantity;
	}

	if (type === 'substract' && componentRef.state.quantity > 1) {
		quantity = --quantity;
	}

	// console.log(quantity);

	componentRef.setState({ quantity: quantity }, callBack);
};
