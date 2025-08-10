import { BrowserRouter, Routes, Route} from 'react-router-dom'
import Header from "./components/Header"
import Footer from './components/Footer'
import Principal from './components/Principal'

import Home from './components/contents/Home'
import QuemSomos from './components/contents/QuemSomos'
import Contato from './components/contents/Contato'

import './App.css'
import './components/Style.css'

function App() {
  return (
    <BrowserRouter>
      <Header />
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quem-somos" element={<QuemSomos />} />
            <Route path="/contato" element={<Contato />} />
        </Routes>
        <Principal />
      <Footer />
    </BrowserRouter>
  )
}

export default App
