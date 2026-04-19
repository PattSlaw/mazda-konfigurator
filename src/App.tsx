import { HashRouter, Routes, Route } from 'react-router-dom'
import SplashPage from './pages/SplashPage'
import ConfiguratorPage from './pages/ConfiguratorPage'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<SplashPage />} />
        <Route path="/:model" element={<ConfiguratorPage />} />
      </Routes>
    </HashRouter>
  )
}
