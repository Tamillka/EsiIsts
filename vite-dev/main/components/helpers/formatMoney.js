import { round } from 'lodash-es';

function formatMoney(input, precision = 2, extra = null) {
	input = round(input, precision);

	if (extra === null) {
		return _g.numberFormat(input, precision, '.', ' ');
	}

	return `${_g.numberFormat(input, precision, '.', ' ')} ${extra}`;
}

export default formatMoney;
