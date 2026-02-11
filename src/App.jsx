import Header from './components/Header'
import Hero from './components/Hero'
import Section2 from './components/Section2'
import CommunePartenaire from './components/CommunePartenaire'
import FaisonsConnaissance from './components/FaisonsConnaissance'
import PreventionHivernale from './components/PreventionHivernale'
import ExpertiseSante from './components/ExpertiseSante'
import TemoignageSimple from './components/TemoignageSimple'
import ApplicationMobile from './components/ApplicationMobile'
import Webinars from './components/Webinars'
import ArticlesEtapesVie from './components/ArticlesEtapesVie'
import PrevoyanceCollectivites from './components/PrevoyanceCollectivites'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="flex flex-col min-h-screen font-sans pt-[128px]">
      <Header />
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
      <Footer />
    </div>
  )
}

export default App
