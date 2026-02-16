import logo from '../assets/logo.svg';

import React, { useState, useRef, useEffect } from 'react';
import { Mail, Home, Shield, ArrowLeft, Info, Key, Eye, EyeOff, Check, X } from 'lucide-react';

const InscriptionEntrepriseCard = () => {
	// Step 1 state
	const [email, setEmail] = useState('');
	const [siret, setSiret] = useState('');
	const [codeEntreprise, setCodeEntreprise] = useState('');
	const [protectDonnees, setProtectDonnees] = useState(false);
	const [condGeneral, setCondGeneral] = useState(false);
	// Step 2 state - Code verification
	const [code1, setCode1] = useState('');
	const [code2, setCode2] = useState('');
	const [code3, setCode3] = useState('');
	const [code4, setCode4] = useState('');
	const [code5, setCode5] = useState('');
	const [code6, setCode6] = useState('');
	// Step 3 state - Password creation
	const [password1, setPassword1] = useState('');
	const [password2, setPassword2] = useState('');
	const [showPassword1, setShowPassword1] = useState(false);
	const [showPassword2, setShowPassword2] = useState(false);
	// Password validation
	const [passwordValidation, setPasswordValidation] = useState({
		size: false,
		uppercase: false,
		lowercase: false,
		number: false,
		special: false
	});
	const [currentStep, setCurrentStep] = useState(1);
	const [errors, setErrors] = useState({});
	const codeRefs = [useRef(), useRef(), useRef(), useRef(), useRef(), useRef()];

	useEffect(() => {
		const newValidation = {
			size: password1.length >= 8 && password1.length <= 12,
			uppercase: /[A-Z]/.test(password1),
			lowercase: /[a-z]/.test(password1),
			number: /[0-9]/.test(password1),
			special: /[!@#$%^&*(),.?":{}|<>]/.test(password1)
		};
		setPasswordValidation(newValidation);
	}, [password1]);

	const isPasswordValid = Object.values(passwordValidation).every(v => v);
	const passwordsMatch = password1 === password2 && password1.length > 0;

	const validateEmail = (email) => {
		const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return re.test(email);
	};

	const validateSiret = (siret) => {
		return siret.length === 14 && /^\d+$/.test(siret);
	};

	const handleCreateUser = (e) => {
		e.preventDefault();
		const newErrors = {};
		if (!validateEmail(email)) {
			newErrors.email = 'Adresse email invalide';
		}
		if (!validateSiret(siret)) {
			newErrors.siret = 'Le SIRET doit contenir 14 chiffres';
		}
		if (!codeEntreprise) {
			newErrors.codeEntreprise = 'Ce champ est requis';
		}
		if (!protectDonnees) {
			newErrors.protectDonnees = 'Ce champ est requis';
		}
		if (!condGeneral) {
			newErrors.condGeneral = 'Ce champ est requis';
		}
		setErrors(newErrors);
		if (Object.keys(newErrors).length === 0) {
			setCurrentStep(2);
		}
	};

	const handleCodeInput = (index, value, refs) => {
		const setters = [setCode1, setCode2, setCode3, setCode4, setCode5, setCode6];
		if (value.length <= 1) {
			setters[index](value);
			if (value && index < 5) {
				refs[index + 1].current?.focus();
			}
		}
	};

	const handleCodeKeyDown = (index, e, refs) => {
		if (e.key === 'Backspace' && !e.target.value && index > 0) {
			refs[index - 1].current?.focus();
		}
	};

	const handleValidateCode = () => {
		const fullCode = `${code1}${code2}${code3}${code4}${code5}${code6}`;
		if (fullCode.length === 6) {
			setCurrentStep(3);
		} else {
			setErrors({ code: 'Le code de vérification saisi est incorrect.' });
		}
	};

	const handleResendCode = () => {
		alert('Un nouveau code vient de vous être envoyé.');
	};

	const handleCreatePassword = () => {
		if (isPasswordValid && passwordsMatch) {
			alert('Bravo ! Votre compte est créé, vous pouvez vous connecter.');
			window.location.href = '/connexion';
		}
	};

	const maskEmail = (email) => {
		if (!email.includes('@')) return email;
		const [local, domain] = email.split('@');
		const maskedLocal = local.substring(0, 2) + '***';
		return `${maskedLocal}@${domain}`;
	};

	return (
		<div className="min-h-screen bg-linear-to-br from-orange-400 via-red-500 to-red-600 flex items-center justify-center p-4">
			<div className="w-full max-w-md">
				   {/* Logo */}
				   <div className="text-center mb-8">
					   <img src={logo} alt="France Mutuelle" className="h-12 sm:h-16 md:h-20 lg:h-24 xl:h-28 w-auto mx-auto mb-2 max-w-full" />
					   <p className="text-xs sm:text-sm md:text-base text-gray-600 mt-2">Extranet Entreprise</p>
				   </div>
				{/* Main Form Card */}
				<div className="bg-white rounded-2xl shadow-2xl p-8">
					{/* Step 1: Registration Form */}
					{currentStep === 1 && (
						<form onSubmit={handleCreateUser}>
							<p className="text-sm text-gray-600 mb-6">
								Les données personnelles recueillies au sein de ce formulaire par le Groupe France mutuelle sont destinées à permettre la création de votre compte. Pour en savoir plus sur vos données personnelles cliquez{' '}
								<a href="https://www.francemutuelle.fr/donnees-personnelles-2/" target="_blank" rel="noopener noreferrer" className="text-red-600 hover:text-red-700 underline">
									ici
								</a>.
							</p>
							{/* Email */}
							<div className="mb-4">
								<label className="block text-gray-700 font-medium mb-2 flex items-center gap-2">
									Identifiant
									<div className="relative group">
										<Info className="w-4 h-4 text-red-600 cursor-pointer" />
										<div className="absolute left-0 top-6 hidden group-hover:block bg-gray-800 text-white text-xs rounded p-2 w-64 z-10">
											Votre email servira d'identifiant pour vous connecter. Un code de vérification vous sera envoyé pour confirmer votre adresse email.
										</div>
									</div>
								</label>
								<div className="relative">
									<Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
									<input
										type="email"
										value={email}
										onChange={(e) => setEmail(e.target.value)}
										className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 ${
											errors.email ? 'border-red-500' : 'border-gray-300'
										}`}
										placeholder="Adresse e-mail"
									/>
								</div>
								{errors.email && <p className="text-red-500 text-xs text-right mt-1">{errors.email}</p>}
							</div>
							{/* SIRET */}
							<div className="mb-4">
								<label className="block text-gray-700 font-medium mb-2 flex items-center gap-2">
									Numéro de SIRET
									<div className="relative group">
										<Info className="w-4 h-4 text-red-600 cursor-pointer" />
										<div className="absolute left-0 top-6 hidden group-hover:block bg-gray-800 text-white text-xs rounded p-2 w-64 z-10">
											Veuillez saisir les 14 chiffres de votre numéro de SIRET.
										</div>
									</div>
								</label>
								<div className="relative">
									<Home className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
									<input
										type="text"
										value={siret}
										onChange={(e) => setSiret(e.target.value.replace(/\D/g, '').slice(0, 14))}
										className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 ${
											errors.siret ? 'border-red-500' : 'border-gray-300'
										}`}
										placeholder="14 chiffres"
										maxLength="14"
									/>
								</div>
								{errors.siret && <p className="text-red-500 text-xs text-right mt-1">{errors.siret}</p>}
							</div>
							{/* Code Entreprise */}
							<div className="mb-4">
								<label className="block text-gray-700 font-medium mb-2 flex items-center gap-2">
									Code entreprise
									<div className="relative group">
										<Info className="w-4 h-4 text-red-600 cursor-pointer" />
										<div className="absolute left-0 top-6 hidden group-hover:block bg-gray-800 text-white text-xs rounded p-2 w-64 z-10">
											Votre code entreprise est indiqué sur vos bordereaux de cotisations et commence par « E_ ».
										</div>
									</div>
								</label>
								<div className="relative">
									<Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
									<input
										type="text"
										value={codeEntreprise}
										onChange={(e) => setCodeEntreprise(e.target.value)}
										className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 ${
											errors.codeEntreprise ? 'border-red-500' : 'border-gray-300'
										}`}
										placeholder=""
									/>
								</div>
								{errors.codeEntreprise && <p className="text-red-500 text-xs text-right mt-1">{errors.codeEntreprise}</p>}
							</div>
							{/* Checkboxes */}
							<div className="mb-4">
								<label className={`flex items-center text-xs cursor-pointer ${errors.protectDonnees ? 'text-red-500' : ''}`}>
									<div className="relative">
										<input
											type="checkbox"
											checked={protectDonnees}
											onChange={(e) => setProtectDonnees(e.target.checked)}
											className="sr-only peer"
										/>
										<div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-red-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
									</div>
									<span className="ml-3">
										Je consens à ce que mes données à caractère personnel soient traitées conformément à la{' '}
										<a href="https://www.francemutuelle.fr/donnees-personnelles-2/" target="_blank" rel="noopener noreferrer" className="text-red-600 hover:text-red-700 underline">
											Politique de Protection des Données
										</a>{' '}
										dont j'atteste avoir pris connaissance.
									</span>
								</label>
								{errors.protectDonnees && <p className="text-red-500 text-xs text-right mt-1">Ce champ est requis.</p>}
							</div>
							<div className="mb-6">
								<label className={`flex items-center text-xs cursor-pointer ${errors.condGeneral ? 'text-red-500' : ''}`}>
									<div className="relative">
										<input
											type="checkbox"
											checked={condGeneral}
											onChange={(e) => setCondGeneral(e.target.checked)}
											className="sr-only peer"
										/>
										<div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-red-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
									</div>
									<span className="ml-3">
										J'atteste avoir pris connaissance des{' '}
										<a href="/public_legal.php?mode=cgu" target="_blank" rel="noopener noreferrer" className="text-red-600 hover:text-red-700 underline">
											Conditions Générales d'Utilisation
										</a>{' '}
										de l'application et en accepte les termes.
									</span>
								</label>
								{errors.condGeneral && <p className="text-red-500 text-xs text-right mt-1">Ce champ est requis.</p>}
							</div>
							<button
								type="submit"
								className="w-full bg-red-700 text-white py-3 rounded-xl font-semibold hover:bg-red-800 transition-colors shadow-md hover:shadow-lg"
							>
								Créer mon espace entreprise
							</button>
							<div className="mt-4">
								<a href="/connexion" className="text-gray-800 hover:text-gray-900 text-sm flex items-center gap-2">
									<ArrowLeft className="w-4 h-4" />
									Retour
								</a>
							</div>
						</form>
					)}
					{/* Step 2: Code Verification */}
					{currentStep === 2 && (
						<div>
							<p className="text-sm text-gray-600 mb-6">
								Nous venons d'envoyer un code de vérification à l'adresse {maskEmail(email)}. Saisissez le code dans la zone ci-dessous.
							</p>
							<div className="flex justify-center gap-2 mb-4">
								{[code1, code2, code3, code4, code5, code6].map((value, index) => (
									<input
										key={index}
										ref={codeRefs[index]}
										type="text"
										maxLength="1"
										value={value}
										onChange={(e) => handleCodeInput(index, e.target.value, codeRefs)}
										onKeyDown={(e) => handleCodeKeyDown(index, e, codeRefs)}
										className={`w-12 h-12 text-center text-xl font-bold border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 ${
											errors.code ? 'border-red-500' : 'border-gray-300'
										}`}
									/>
								))}
							</div>
							{errors.code && <p className="text-red-500 text-xs text-right mb-4">{errors.code}</p>}
							<button
								onClick={handleValidateCode}
								className="w-full bg-red-700 text-white py-3 rounded-xl font-semibold hover:bg-red-800 transition-colors shadow-md hover:shadow-lg mb-4"
							>
								Valider mon code
							</button>
							<div className="text-center mb-4">
								<p className="text-sm text-gray-600 mb-3">Vous n'avez pas reçu de code ?</p>
								<div className="flex gap-2 justify-center">
									<button
										onClick={handleResendCode}
										className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition-colors flex items-center gap-2"
									>
										<Mail className="w-4 h-4" />
										Renvoyer
									</button>
									<button
										onClick={() => alert('Avez-vous vérifié votre dossier SPAM ?')}
										className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition-colors flex items-center gap-2"
									>
										<Info className="w-4 h-4" />
										Aide
									</button>
								</div>
							</div>
							<div className="mt-4">
								<a href="#" onClick={(e) => { e.preventDefault(); setCurrentStep(1); }} className="text-gray-800 hover:text-gray-900 text-sm flex items-center gap-2">
									<ArrowLeft className="w-4 h-4" />
									Retour
								</a>
							</div>
						</div>
					)}
					{/* Step 3: Password Creation */}
					{currentStep === 3 && (
						<div>
							<p className="text-sm text-gray-600 mb-4">
								Votre adresse email a bien été validée. Veuillez créer votre mot de passe.
							</p>
							<div className="mb-4">
								<p className="text-sm text-gray-700 mb-2">Veuillez saisir :</p>
								<ul className="space-y-1 text-xs">
									<li className="flex items-center gap-2">
										{passwordValidation.size ? (
											<Check className="w-4 h-4 text-green-600" />
										) : (
											<X className="w-4 h-4 text-red-600" />
										)}
										Entre 8 et 12 caractères
									</li>
									<li className="flex items-center gap-2">
										{passwordValidation.uppercase ? (
											<Check className="w-4 h-4 text-green-600" />
										) : (
											<X className="w-4 h-4 text-red-600" />
										)}
										Une majuscule
									</li>
									<li className="flex items-center gap-2">
										{passwordValidation.lowercase ? (
											<Check className="w-4 h-4 text-green-600" />
										) : (
											<X className="w-4 h-4 text-red-600" />
										)}
										Une minuscule
									</li>
									<li className="flex items-center gap-2">
										{passwordValidation.number ? (
											<Check className="w-4 h-4 text-green-600" />
										) : (
											<X className="w-4 h-4 text-red-600" />
										)}
										Un chiffre
									</li>
									<li className="flex items-center gap-2">
										{passwordValidation.special ? (
											<Check className="w-4 h-4 text-green-600" />
										) : (
											<X className="w-4 h-4 text-red-600" />
										)}
										Un caractère spécial
									</li>
								</ul>
							</div>
							{/* Password 1 */}
							<div className="mb-4">
								<label className="block text-gray-700 font-medium mb-2">Mot de passe</label>
								<div className="relative">
									<Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
									<input
										type={showPassword1 ? 'text' : 'password'}
										value={password1}
										onChange={(e) => setPassword1(e.target.value)}
										className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500"
									/>
									<button
										type="button"
										onClick={() => setShowPassword1(!showPassword1)}
										className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
									>
										{showPassword1 ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
									</button>
								</div>
							</div>
							{/* Password 2 */}
							<div className="mb-6">
								<label className="block text-gray-700 font-medium mb-2">Confirmation du mot de passe</label>
								<div className="relative">
									<Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
									<input
										type={showPassword2 ? 'text' : 'password'}
										value={password2}
										onChange={(e) => setPassword2(e.target.value)}
										className={`w-full pl-10 pr-12 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 ${
											password2 && !passwordsMatch ? 'border-red-500' : 'border-gray-300'
										}`}
									/>
									<button
										type="button"
										onClick={() => setShowPassword2(!showPassword2)}
										className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
									>
										{showPassword2 ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
									</button>
								</div>
								{password2 && !passwordsMatch && (
									<p className="text-red-500 text-xs text-right mt-1">Mots de passe non identique</p>
								)}
							</div>
							<button
								onClick={handleCreatePassword}
								disabled={!isPasswordValid || !passwordsMatch}
								className={`w-full py-3 rounded-xl font-semibold transition-colors shadow-md hover:shadow-lg ${
									isPasswordValid && passwordsMatch
										? 'bg-red-700 text-white hover:bg-red-800'
										: 'bg-gray-300 text-gray-500 cursor-not-allowed'
								}`}
							>
								Valider
							</button>
						</div>
					)}
				</div>
				{/* Footer */}
				<div className="mt-6 text-center text-white text-xs space-y-2">
					<a href="/public_legal.php?mode=cgu" target="_blank" className="hover:underline block">
						Nos Conditions Générales d'Utilisation
					</a>
					<a href="https://www.francemutuelle.fr/donnees-personnelles-2/" target="_blank" className="hover:underline block">
						Protection des données personnelles
					</a>
					<a href="/public_legal.php?mode=mention" target="_blank" className="hover:underline block">
						Mentions légales
					</a>
				</div>
			</div>
		</div>
	);
};

export default InscriptionEntrepriseCard;
