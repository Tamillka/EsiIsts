import React from 'react';

const ErrorPopup = ({ onClose }) => {
	return (
		<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
			<div className="bg-[#FFF] rounded-lg shadow-lg p-6 max-w-md w-full text-center">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					className="h-12 w-12 text-red-500 mx-auto mb-4"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
					strokeWidth={2}>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						d="M6 18L18 6M6 6l12 12"
					/>
				</svg>
				<h2 className="text-2xl font-bold m-6">Kaut kas nogāja greizi!</h2>
				<p className="text-gray-700 m-6">
					Mēs nevarējām apstrādāt Jūsu maksājumu.
					<br />
					Lūdzu, mēģiniet vēlreiz vai sazinieties ar atbalstu.
				</p>
				<button
					className="mt-2 px-4 py-2 bg-gray-500 text-[#FFF] rounded hover:bg-gray-600 transition"
					onClick={onClose}>
					Aizvērt
				</button>
			</div>
		</div>
	);
};

export default ErrorPopup;
