import React, { PureComponent as Component } from 'react';
import PropTypes from 'prop-types';

import WithUi from 'hoc/store/ui';
import ZiedojumsIcon from '../ziedojums/svg/ZiedojumsIcon';

import SuccessPopup from './components/SuccessPopup';
import ErrorPopup from './components/ErrorPopup';

import Form from 'ui/form';
import Field from 'ui/form/field';
import Input from 'ui/inputs/input';
import RadioGroup from 'ui/inputs/radio_group';
import TextArea from 'ui/inputs/textarea';
import Checkbox from 'ui/inputs/checkbox';
import FormSubmitButton from 'ui/form/form_submit_button';
import HeartIcon from '../ziedojums/svg/HeartIcon';
import Hero from '../have_done/components/hero/Hero';

const propTypes = {};

const defaultProps = {};

const uiProps = (ownProps) => {
	return {};
};

// const session = uiStore.get('checkout_session', false);
// const data = session?.data ?? { order_number: '' };

const inputFields = ({ name, label, disabled = false }) => {
	return (
		<Field
			name={name}
			component={Input}
			disabled={disabled}
			displayType="column"
			classNames={{
				wrapper: 'self-stretch flex flex-col',
				label: 'hidden',
				'input-wrapper_column': '',
			}}
			componentProps={{
				classNames: {
					wrapper:
						'self-stretch bg-[#FFF] min-h-[45px] rounded-2xl outline outline-1 outline-gray-900/20 my-[16px]',
					wrapper_disabled: 'bg-gray-300/80',
					input:
						'text-gray-900 w-full min-h-[45px] p-[16px] rounded-2xl font-normal font-Poppins placeholder-gray-900/80',
				},

				placeholder: label,
			}}
		/>
	);
};

class Ziedojums extends Component {
	constructor(props) {
		super(props);
		this.state = {
			selectedAmount: '',
			isAnonymous: false,
			showPopup: false,
			showErrorPopup: false,
		};
	}

	handleAmountChange = (value) => {
		this.setState({ selectedAmount: value }, () => {});
	};

	componentDidMount() {
		const params = new URLSearchParams(window.location.search);
		if (params.get('showSuccess') === 'true') {
			this.setState({ showPopup: true });
		}
		if (params.get('showSuccess') === 'false') {
			this.setState({ showErrorPopup: true });
		}
	}

	render() {
		return (
			<>
				<Hero
					backgroundImage="/img/ui/media/donation.jpg"
					heading="Ziedot"
					text="Bet lielākajā daļā no tiem ir veikti dažāda veida labojumi, piemēram, humoristiski iespraudumi vai nejauši vārdi, kas pat aptuveni nav līdzīgi latīņu valodai.."
				/>
				<div className="container mx-auto my-[112px] flex xl:flex-row flex-col gap-20 px-6 md:px-0">
					{this.state.showPopup && (
						<SuccessPopup onClose={() => this.setState({ showPopup: false })} />
					)}
					{this.state.showErrorPopup && (
						<ErrorPopup
							onClose={() => this.setState({ showErrorPopup: false })}
						/>
					)}

					<div className=" inline-flex flex-col  gap-12 w-full">
						<div className=" flex flex-col gap-6 ">
							<div className=" text-gray-900 text-3xl font-semibold font-Poppins leading-10 ">
								Ziedošanas iespējas
							</div>
							<div className="text-gray-900 text-sm font-normal font-Poppins leading-normal flex flex-col gap-3">
								<div>
									Biedrība ESI īsts ir sabiedriskā labuma organizācija, kas
									darbojas kopš 2023. gada. Organizācijas mērķis ir veicināt
									bērnu un jauniešu vispārējo veselību, fokusējoties kā uz
									fizisko tā mentālo labklājību.
								</div>
								<div>
									Galveno akcentu piešķiram profilaksei, palīdzot jauniešiem
									izstrādāt veselīgas rutīnas un disciplīnu, kā arī attīstīt
									pašregulācijas prasmes un rituālus, kas veido viņu ikdienu tā,
									lai efektīvi novērstu potenciālās mentālās un fiziskās
									veselības problēmas.
								</div>
								<div>
									Papildus tam mūsu organizācija sniedz atbalstu bērniem,
									jauniešiem un ģimenēm, kas jau ir saskārušies ar dažādām
									veselības un citām grūtībām. Sadarbojamies ar bērniem un
									jauniešiem, kuriem ir dažādas sarežģitas situācijas mācību un
									/vai uzvedības jautājumos, tāpat ir novērotas fiziskās un/vai
									mentālās veselības problēmas, kuras ilgtermiņā nerisinot
									varētu progresēt veidojoties par nopietnām problēmām.
								</div>
							</div>
						</div>
						<div className="h-96">
							<ZiedojumsIcon width={'100%'} />
						</div>
					</div>
					<div className="bg-gray-200  w-full rounded-[32px] ">
						<div className="m-8">
							<Form
								action="checkout/actions"
								extraData={{
									action: 'create',
									amount: this.state.selectedAmount,
								}}
								onSuccess={({ response }) => {
									if (response.checkout_url) {
										window.location.href = response.checkout_url;
									} else {
										alert('No redirect URL received from server.');
									}
								}}>
								<div className="gap-6 flex flex-col pb-8">
									<div className=" text-gray-900 text-xl font-semibold font-Poppins leading-normal">
										Ziedojums
									</div>
									<Field
										name="payment_frequency"
										component={RadioGroup}
										componentProps={{
											options: [
												{ value: 'one_time', label: 'Vienreizējs' },
												{ value: 'monthly', label: 'Ikmēneša' },
											],
											classNames: {
												inner: 'flex flex-row',
												'option-wrapper':
													'flex items-center mr-4 cursor-pointer',
												option:
													'w-4 h-4 border-2 border-[#FF8166] rounded-full mr-2 flex items-center justify-center',
												circle: 'w-2 h-2 bg-[#FF8166] rounded-full',
												label:
													'justify-center text-gray-900 text-sm font-semibold font-Poppins',
												label_disabled: 'text-gray-400',
											},
										}}
									/>
									<Field
										name="names"
										onChange={({ value }) => {
											this.setState({ selectedAmount: value });
										}}
										component={RadioGroup}
										componentProps={{
											options: [
												{ value: 5, label: '5 Eur' },
												{ value: 10, label: '10 Eur' },
												{ value: 20, label: '20 Eur' },
												{ value: 30, label: '30 Eur' },
												{ value: 50, label: '50 Eur' },
												{ value: 100, label: '100 Eur' },
												{ value: 200, label: '200 Eur' },
												{ value: 0, label: 'Cits' },
											],
											classNames: {
												wrapper:
													'self-stretch inline-flex justify-start items-center gap-2 flex-wrap content-center',
												inner: 'flex flex-wrap gap-2',
												'option-wrapper':
													'transition-all hover: px-4 py-3 rounded-full outline outline-1 outline-offset-[-0.5px] outline-[#FF8166] flex justify-center items-center cursor-pointer',
												'option-wrapper_disabled':
													'opacity-50 cursor-not-allowed',
												option: '',
												circle: '',
												circle_main: '',
												circle_disabled: '',
												label:
													'text-sm font-semibold font-Poppins justify-start',
											},
											renderOption: ({
												index,
												label,
												value,
												classNames,
												active,
												RadioGroup,
											}) => {
												return (
													<div
														key={index}
														className={`${classNames['option-wrapper']} ${active ? 'bg-[#FF8166] hover:bg-[#FF7166] ' : 'bg-[#FFF] hover:bg-[#FF8166]/5 '}`}
														onClick={() => RadioGroup.onChange(value)}>
														<div
															className={`${classNames['label']} ${active ? 'text-[#FFF]' : 'text-[#FF8166]'}`}>
															{label}
														</div>
													</div>
												);
											},
										}}
									/>
									{}
									{this.state.selectedAmount === '0' && (
										<Field
											name="names"
											isRequired={false}
											component={Input}
											displayType="column"
											classNames={{
												wrapper: 'self-stretch flex flex-col',
												label: 'hidden',
											}}
											onChange={({ value, Field }) => {
												const onlyPositiveDigits = value.replace(/\D/g, '');
												Field.setValue(onlyPositiveDigits);
												this.setState({ selectedAmount: value });
											}}
											componentProps={{
												classNames: {
													wrapper:
														'self-stretch bg-[#FFF] min-h-[45px] rounded-2xl outline outline-1 outline-gray-900/20 ',
													input:
														'text-gray-900 w-full min-h-[45px] p-[16px] rounded-2xl font-normal font-Poppins placeholder-gray-900/80',
												},

												placeholder: 'Ievadi savu summu',
											}}
										/>
									)}
									<Field
										label="Papildus informācija par ziedojumu (pēc izvēles)"
										name="additional_info"
										component={TextArea}
										displayType="column"
										classNames={{
											wrapper: 'self-stretch flex flex-col',
											label: 'hidden',
											'input-wrapper_column': '',
										}}
										componentProps={{
											classNames: {
												wrapper:
													'min-h-24 bg-[#FFF] rounded-2xl outline outline-1 outline-gray-900/20',
												textarea:
													'text-gray-900 text-sm font-normal fontPoppins leading-tight placeholder-gray-900/50 rounded-2xl w-full min-h-24 p-4',
											},
											placeholder:
												'Papildus informācija par ziedojumu (pēc izvēles)',
										}}
									/>
								</div>

								<div className="opacity-20 outline outline-1 outline-gray-900" />
								<div className="pt-6 text-gray-900 text-xl font-semibold font-Poppins leading-normal">
									Kontakti
								</div>

								{inputFields({
									name: 'name',
									label: 'Vārds',
									disabled: this.state.isAnonymous,
								})}
								{inputFields({
									name: 'surname',
									label: 'Uzvārds',
									disabled: this.state.isAnonymous,
								})}
								{inputFields({
									name: 'email',
									label: 'E-pasts',
									disabled: false,
								})}

								<div className="self-stretch inline-flex flex-col justify-start items-start gap-2">
									<Field
										name="isAnonymous"
										component={Checkbox}
										displayType="row"
										onChange={({ value, Field }) => {
											const form = Field.props.formContext.Form;
											const currentName = form.fields.name.getValue();

											if (value == 1) {
												form.update({ name: 'Anonīms', surname: 'Anonīms' });
												this.setState({ isAnonymous: true });
											} else {
												this.setState({ isAnonymous: false });
											}
											if (currentName === 'Anonīms' && value == 0) {
												form.update({ name: '', surname: '' });
											}
										}}
										componentProps={{
											classNames: {
												wrapper:
													'w-5 h-5 relative bg-[#FFF] rounded-sm outline outline-1 outline-gray-900/20 cursor-pointer',
												tick: 'w-4 h-4 mt-[2px] ml-[2px] bg-[#FF8166] rounded-sm',
											},
											label: 'Vēlos palikt anonīms',
										}}
									/>

									<Field
										name="usage_rules"
										component={Checkbox}
										mustAccept={true}
										displayType="row"
										componentProps={{
											classNames: {
												wrapper:
													'w-5 h-5 relative bg-[#FFF] rounded-sm outline outline-1 outline-gray-900/20 cursor-pointer ',
												tick: 'w-4 h-4 mt-[2px] ml-[2px] bg-[#FF8166] rounded-sm ',
											},
											label: (
												<>
													<span>Es piekrītu </span>
													<span className="underline">noteikumiem</span>
													<span> *</span>
												</>
											),
										}}
									/>
								</div>

								<div className="opacity-20 outline outline-1 outline-gray-900 mt-8" />
								<div className="text-gray-900 text-xl font-semibold font-Poppins leading-normal mt-14 mb-6">
									Maksājums
								</div>
								<Field
									name="payment_method"
									component={RadioGroup}
									componentProps={{
										options: [
											{ value: 'klix', label: 'Maksājumu karte' },
											{ value: 'citadele', label: 'Citadele' },
											{ value: 'swedbank', label: 'Swedbanka' },
											{ value: 'seb', label: 'SEB banka' },
										],
										classNames: {
											inner: 'flex flex-wrap gap-2',
											'option-wrapper': 'flex items-center mr-4 cursor-pointer',
											option:
												'w-4 h-4 border-2 border-[#FF8166] rounded-full mr-2 flex items-center justify-center',
											circle: 'w-2 h-2 bg-[#FF8166] rounded-full',
											label:
												'justify-center text-gray-900 text-sm font-semibold font-Poppins',
											label_disabled: 'text-gray-400',
										},
									}}
								/>
								<FormSubmitButton
									render={({ locked, onClick }) => (
										<button
											type="button"
											onClick={onClick}
											disabled={locked}
											className="w-full md:w-auto mt-8 px-6 py-3 bg-[#FF8166] hover:bg-[#FF7166] transition-all rounded-[50px] outline outline-2 outline-offset-[-2px] outline-red-400 inline-flex justify-center items-center gap-2 disabled:opacity-50">
											<div className="w-6 h-6 relative overflow-hidden">
												<HeartIcon />
											</div>
											<div className="justify-start text-[#FFF] text-base font-semibold font-Poppins">
												Ziedot
											</div>
										</button>
									)}
								/>
							</Form>
						</div>
					</div>
				</div>
			</>
		);
	}
}

Ziedojums.propTypes = propTypes;

Ziedojums.defaultProps = defaultProps;

export default WithUi(uiProps)(Ziedojums);
