import React from 'react';

const SuccessPopup = ({ onClose }) => {
	return (
		<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
			<div className="bg-[#FFF] rounded-lg shadow-lg p-6 max-w-md w-full text-center">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					className="h-12 w-12 text-green-500 mx-auto mb-4"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
					strokeWidth={2}>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						d="M5 13l4 4L19 7"
					/>
				</svg>
				<h2 className="text-2xl font-bold m-6">Paldies par Jūsu ziedojumu!</h2>
				<p className="text-gray-700 m-6">
					Mēs esam ļoti pateicīgi par Jūsu atbalstu.
					<br />
					Tuvākajā laikā Jūs saņemsiet rēķinu uz norādīto e-pastu.
				</p>
				<button
					className="mt-2 px-4 py-2 bg-[#FF8166] text-[#FFF] rounded hover:bg-[#FF7166] transition"
					onClick={onClose}>
					Aizvērt
				</button>
			</div>
		</div>
	);
};

export default SuccessPopup;
