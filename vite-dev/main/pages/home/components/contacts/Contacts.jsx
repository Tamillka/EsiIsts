import React, { PureComponent as Component } from 'react';
import styles from './Contacts.module.less';
import PropTypes from 'prop-types';
import Button from 'ui/controls/button';
import Form from 'ui/form';
import Field from 'ui/form/field';
import Input from 'ui/inputs/input';
import TextArea from 'ui/inputs/textarea';
import Checkbox from 'ui/inputs/checkbox';
import Link from 'core/navigation/link';
import WatsappIconBig from 'main/components/ui/svg/WatsappIconBig';
import GmailIcon from 'main/components/ui/svg/GmailIcon';
import LocationIcon from 'main/components/ui/svg/LocationIcon';
import ContactLogo from 'main/components/ui/svg/ContactLogo';
import ContactDecoration from 'main/components/ui/svg/ContactDecoration';
import ArrowIcon from 'main/components/ui/svg/ArrowIcon';

import WithUi from 'hoc/store/ui';
import Editable from 'cms/editable';

const propTypes = {
	langData: PropTypes.any,
	data: PropTypes.any,
};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {
		content: {
			contactcontent: {
				langData: 'langData',
				data: 'data',
			},
		},
	};
};

class Contacts extends Component {
	constructor(props) {
		super(props);
		this.form = React.createRef();
	}

	render() {
		const { langData, data } = this.props;

		return (
			<div className={styles.wrapper}>
				<div className={styles.content}>
					<Editable
						edit={{
							name: 'contactcontent',
						}}>
						<div className={styles.info}>
							<div className={styles.heading}>{langData.title1}</div>
							<div className={styles.blockInfo}>
								<div className={styles.btns}>
									<Link to="tel:+37126158080" className={styles.flexBtn}>
										<WatsappIconBig />
										<div className={styles.textBtn}>+371 26 158 080</div>
									</Link>
									<Link to="mailto:info@esiist.lv" className={styles.flexBtn}>
										<GmailIcon />
										<div className={styles.textBtn}>info@esiist.lv</div>
									</Link>
								</div>
								<div className={styles.locationBlock}>
									<LocationIcon />
									<div className={styles.text}>
										{/* Kuģinieku iela 5, Liepāja,
										<br />
										Latvija, LV-3416 */}
										{data.address}
									</div>
								</div>
							</div>
							<ContactLogo />
						</div>
						<div className={styles.block}>
							<div className={styles.heading}>{langData.title2}</div>

							<Form ref={this.form} action="contact_form/send" refresh={true}>
								<div className={styles.formBlock}>
									<div className={styles.form}>
										<Field
											name="name"
											component={Input}
											componentProps={{
												placeholder: 'Vārds *',
												classNames: {
													wrapper: styles.inputWrapperCustom,
													input: styles.inputCustom,
												},
											}}
										/>
										<Field
											name="email"
											component={Input}
											componentProps={{
												classNames: {
													wrapper: styles.inputWrapperCustom,
													input: styles.inputCustom,
												},
												placeholder: 'E-pasts *',
											}}
										/>
										<Field
											name="phone"
											component={Input}
											componentProps={{
												classNames: {
													wrapper: styles.inputWrapperCustom,
													input: styles.inputCustom,
												},
												placeholder: 'Telefons *',
											}}
										/>
										<Field
											name="message"
											component={TextArea}
											componentProps={{
												placeholder: 'Ziņu raksti šeit...',
												classNames: {
													wrapper: styles.textareaWrapper,
													input: styles.textarea,
												},
											}}
										/>
									</div>
									<div className={styles.block1}>
										<div className={styles.checkboxBlock}>
											<Field
												name="accept_policy"
												component={Checkbox}
												componentProps={{
													required: true,
													classNames: {
														wrapper: styles.checkboxWrapper,
														input: styles.customCheckbox,
													},
												}}
											/>
											<div className={styles.label}>
												Es piekrītu{' '}
												<Link to="" className={styles.underline}>
													privātuma politikas
												</Link>{' '}
												noteikumiem
											</div>
										</div>
										<Button
											classNames={{ wrapper: styles.btnCustom }}
											customTitle={
												<span className={styles.btnContent}>
													Sūtīt <ArrowIcon />
												</span>
											}
											onClick={() => this.form.current.submit()}
										/>
									</div>
								</div>
							</Form>
						</div>
					</Editable>
				</div>
				<ContactDecoration />
			</div>
		);
	}
}

Contacts.propTypes = propTypes;
Contacts.defaultProps = defaultProps;

export default WithUi(uiProps)(Contacts);
