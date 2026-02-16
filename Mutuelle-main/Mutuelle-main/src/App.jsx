import InscriptionEntrepriseCard from './components/InscriptionEntrepriseCard';
import Accessibilite from './pages/Accessibilite';
import Header from './components/Header';
import Hero from './components/Hero';
import Section2 from './components/Section2';
import CommunePartenaire from './components/CommunePartenaire';
import FaisonsConnaissance from './components/FaisonsConnaissance';
import PreventionHivernale from './components/PreventionHivernale';
import ExpertiseSante from './components/ExpertiseSante';
import TemoignageSimple from './components/TemoignageSimple';
import ApplicationMobile from './components/ApplicationMobile';
import Webinars from './components/Webinars';
import ArticlesEtapesVie from './components/ArticlesEtapesVie';
import PrevoyanceCollectivites from './components/PrevoyanceCollectivites';
import Footer from './components/Footer';
import AgencePage from './pages/AgencePage';
import ConnexionCard from './components/ConnexionCard';
import ConnexionEntrepriseCard from './components/ConnexionEntrepriseCard';
import InscriptionCard from './components/InscriptionCard';
import NousRejoindre from './pages/NousRejoindre';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="flex flex-col min-h-screen font-sans pt-[128px]">
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Section2 />
              <CommunePartenaire />
              <FaisonsConnaissance />
              <PreventionHivernale />
              <ExpertiseSante />
              <TemoignageSimple />
              <ApplicationMobile />
              <Webinars />
              <ArticlesEtapesVie />
              <PrevoyanceCollectivites />
            </>
          }
        />
        <Route path="/agence" element={<AgencePage />} />
        <Route path="/accessibilite" element={<Accessibilite />} />
        <Route path="/nous-rejoindre" element={<NousRejoindre />} />
        <Route path="/connexion-adherent" element={<ConnexionCard />} />
        <Route path="/connexion-entreprise" element={<ConnexionEntrepriseCard />} />
        <Route path="/inscription" element={<InscriptionCard />} />
        <Route path="/inscription-entreprise" element={<InscriptionEntrepriseCard />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
