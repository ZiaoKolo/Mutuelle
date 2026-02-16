import React, { useState } from 'react';
import { User, Shield, Calendar, Home, Mail, HelpCircle, ArrowLeft } from 'lucide-react';
import logo from '../assets/logo.svg';

export default function InscriptionCard() {
	const [formData, setFormData] = useState({
		referenceAdherent: '',
		numeroSecu: '',
		dateNaissance: '',
		codePostal: '',
		email: '',
		acceptDataProtection: false,
		acceptToS: false
	});

	const handleChange = (e) => {
		const { name, value, type, checked } = e.target;
		setFormData(prev => ({
			...prev,
			[name]: type === 'checkbox' ? checked : value
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log('Inscription:', formData);
	};

	const formatDate = (value) => {
		// Auto-format date as JJ/MM/AAAA
		const cleaned = value.replace(/\D/g, '');
		let formatted = cleaned;
    
		if (cleaned.length >= 2) {
			formatted = cleaned.slice(0, 2) + '/' + cleaned.slice(2);
		}
		if (cleaned.length >= 4) {
			formatted = cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4) + '/' + cleaned.slice(4, 8);
		}
    
		return formatted;
	};

	const handleDateChange = (e) => {
		const formatted = formatDate(e.target.value);
		setFormData(prev => ({ ...prev, dateNaissance: formatted }));
	};

	return (
		<div className="min-h-screen flex flex-col justify-center items-center bg-linear-to-br from-orange-400 via-red-500 to-red-600 py-8 px-4">
			{/* Logo */}
			<div className="flex flex-col items-center mb-6">
				<img src={logo} alt="France Mutuelle" className="w-35 h-auto mb-2" />
			</div>

			{/* Registration Card */}
			<div className="w-full max-w-md bg-white rounded-2xl shadow-2xl px-8 py-8">
				{/* Header Text */}
				<p className="text-xs text-gray-600 mb-6 text-center leading-relaxed">
					Les données recueillies par ce formulaire font l'objet d'un traitement informatique 
					par France Mutuelle, Responsable de traitement, destinées à la création de votre compte.
				</p>
				<form onSubmit={handleSubmit} className="space-y-4">
					{/* Référence adhérent Field */}
					<div className="relative">
						<div className="flex items-center bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
							<div className="pl-4 pr-2 py-4">
								<User className="w-5 h-5 text-red-600" />
							</div>
							<div className="flex-1">
								<label htmlFor="referenceAdherent" className="block text-xs text-gray-600 mb-1">
									Référence adhérent
								</label>
								<input
									id="referenceAdherent"
									name="referenceAdherent"
									type="text"
									inputMode="numeric"
									maxLength="11"
									value={formData.referenceAdherent}
									onChange={handleChange}
									className="w-full outline-none text-gray-800 text-sm"
								/>
							</div>
							<button
								type="button"
								className="p-2 mr-2 hover:bg-gray-100 rounded-lg transition-colors"
								title="Aide"
							>
								<HelpCircle className="w-5 h-5 text-gray-400" />
							</button>
						</div>
					</div>
					{/* Numéro de sécurité sociale Field */}
					<div className="relative">
						<div className="flex items-center bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
							<div className="pl-4 pr-2 py-4">
								<Shield className="w-5 h-5 text-red-600" />
							</div>
							<div className="flex-1 pr-4">
								<label htmlFor="numeroSecu" className="block text-xs text-gray-600 mb-1">
									Numéro de sécurité sociale
								</label>
								<input
									id="numeroSecu"
									name="numeroSecu"
									type="text"
									maxLength="15"
									value={formData.numeroSecu}
									onChange={handleChange}
									className="w-full outline-none text-gray-800 text-sm"
								/>
							</div>
						</div>
					</div>
					{/* Date de naissance Field */}
					<div className="relative">
						<div className="flex items-center bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
							<div className="pl-4 pr-2 py-4">
								<Calendar className="w-5 h-5 text-red-600" />
							</div>
							<div className="flex-1 pr-4">
								<label htmlFor="dateNaissance" className="block text-xs text-gray-600 mb-1">
									Date de naissance
								</label>
								<input
									id="dateNaissance"
									name="dateNaissance"
									type="text"
									inputMode="numeric"
									placeholder="jj/mm/aaaa"
									value={formData.dateNaissance}
									onChange={handleDateChange}
									maxLength="10"
									className="w-full outline-none text-gray-800 text-sm"
								/>
							</div>
						</div>
					</div>
					{/* Code postal Field */}
					<div className="relative">
						<div className="flex items-center bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
							<div className="pl-4 pr-2 py-4">
								<Home className="w-5 h-5 text-red-600" />
							</div>
							<div className="flex-1 pr-4">
								<label htmlFor="codePostal" className="block text-xs text-gray-600 mb-1">
									Code postal de résidence
								</label>
								<input
									id="codePostal"
									name="codePostal"
									type="text"
									inputMode="numeric"
									maxLength="5"
									value={formData.codePostal}
									onChange={handleChange}
									className="w-full outline-none text-gray-800 text-sm"
								/>
							</div>
						</div>
					</div>
					{/* Email info text */}
					<p className="text-xs text-gray-600 text-center py-2">
						<small>
							Votre email deviendra votre identifiant de connexion.<br />
							Un code de vérification va vous être envoyé afin de vérifier votre adresse.
						</small>
					</p>
					{/* Email Field */}
					<div className="relative">
						<div className="flex items-center bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
							<div className="pl-4 pr-2 py-4">
								<Mail className="w-5 h-5 text-red-600" />
							</div>
							<div className="flex-1 pr-4">
								<label htmlFor="email" className="block text-xs text-gray-600 mb-1">
									Adresse e-mail
								</label>
								<input
									id="email"
									name="email"
									type="email"
									inputMode="email"
									value={formData.email}
									onChange={handleChange}
									className="w-full outline-none text-gray-800 text-sm"
								/>
							</div>
						</div>
					</div>
					{/* Data Protection Checkbox */}
					<div className="flex items-start gap-3 py-2">
						<div className="relative mt-1">
							<input
								id="acceptDataProtection"
								name="acceptDataProtection"
								type="checkbox"
								checked={formData.acceptDataProtection}
								onChange={handleChange}
								className="sr-only peer"
							/>
							  <div className="w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-red-600 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full cursor-pointer"></div>
						</div>
						<label htmlFor="acceptDataProtection" className="text-xs text-gray-600 cursor-pointer leading-relaxed">
							Je consens à ce que mes données à caractère personnel soient traitées conformément à la{' '}
							<a href="#" className="text-red-600 underline hover:text-red-700">
								Politique de Protection des Données
							</a>
							{' '}dont j'atteste avoir pris connaissance.
						</label>
					</div>
					{/* ToS Checkbox */}
					<div className="flex items-start gap-3 py-2">
						<div className="relative mt-1">
							<input
								id="acceptToS"
								name="acceptToS"
								type="checkbox"
								checked={formData.acceptToS}
								onChange={handleChange}
								className="sr-only peer"
							/>
							  <div className="w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-red-600 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full cursor-pointer"></div>
						</div>
						<label htmlFor="acceptToS" className="text-xs text-gray-600 cursor-pointer leading-relaxed">
							J'atteste avoir pris connaissance des{' '}
							<a href="#" className="text-red-600 underline hover:text-red-700">
								Conditions Générales d'Utilisation de l'application
							</a>
							{' '}et en accepte les termes
						</label>
					</div>
					{/* Submit Button */}
					<button
						type="submit"
						className="w-full bg-red-700 hover:bg-red-800 text-white font-semibold py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all uppercase text-sm"
					>
						Recevoir mon code de vérification
					</button>
					{/* Return Button */}
					<div className="pt-4 border-t border-gray-200">
						<button
							type="button"
							className="w-full bg-gray-800 hover:bg-gray-900 text-white font-semibold py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 uppercase text-sm"
						>
							<ArrowLeft className="w-4 h-4" />
							Retour
						</button>
					</div>
				</form>
			</div>
			{/* Footer Links */}
			<div className="text-center mt-6 space-y-1">
				<a href="#" className="block text-sm text-white hover:text-gray-200 transition-colors">
					Nos Conditions Générales d'Utilisation
				</a>
				<a href="#" className="block text-sm text-white hover:text-gray-200 transition-colors">
					Protection des données personnelles
				</a>
				<a href="#" className="block text-sm text-white hover:text-gray-200 transition-colors">
					Mentions légales
				</a>
			</div>
		</div>
	);
}
