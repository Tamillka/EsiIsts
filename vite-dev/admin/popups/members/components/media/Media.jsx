import React, { Fragment, PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';

import Title from 'ui/common/title';

// import ImagesAdministration from 'ui/media/administration/image/cms';
import ImagesAdministration from 'ui/media/administration/images/main';

const propTypes = {
	id: PropTypes.number.isRequired,
	action: PropTypes.string.isRequired,
	containerName: PropTypes.string.isRequired,
	popupName: PropTypes.string.isRequired,
	tableName: PropTypes.string.isRequired,

	//from ui
	item: PropTypes.object,
};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {
		[ownProps.containerName]: {
			data: {
				item: 'item',
			},
		},
	};
};

class Media extends Component {
	constructor(props) {
		super(props);
	}

	// onUpdate = ({ image }) => {
	// 	//<editor-fold defaultstate="collapsed" desc="onSuccess">
	// 	const { tableName, containerName } = this.props;
	// 	ee.trigger(events.datatable.refresh, { id: tableName });

	// 	if (uiStore.get(`${containerName}.mounted`, false)) {
	// 		uiStore.set(`${containerName}.data.image`, image);
	// 	}
	// 	//</editor-fold>
	// };

	render() {
		const { item, id } = this.props;

		return (
			<Fragment>
				<Title>Attēli</Title>
				{/* <ImageAdministration
					id={id}
					containerName="members_item_gallery"
					// containerId={id}
					showDelete={true}
					onUpdate={({ response, image, ImageAdministration }) => {
						console.log('onUpdate:', { response, image, ImageAdministration });
					}}
					onDelete={({ response, image, ImageAdministration }) => {
						console.log('onDelete:', { response, image, ImageAdministration });
					}}
				/> */}
				<ImagesAdministration
					containerName="members_item_gallery"
					containerId={id}
					addNewItemsTo="end" //end,start
					showEdit={true}
					showDelete={true}
					onChange={({ items, ImagesAdministration }) => {
						console.log('onChange:', { items, ImagesAdministration });
					}}
				/>
			</Fragment>
		);
	}
}

Media.propTypes = propTypes;

Media.defaultProps = defaultProps;

Media = WithUi(uiProps)(Media);

export default Media;
