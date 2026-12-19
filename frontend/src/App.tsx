import MainLayout from './layouts/MainLayout'
import SimulationPage from './pages/SimulationPage'
import { useAuth } from './hooks/useAuth'
import { useSimulationConfig } from './hooks/useSimulation'
import './App.css'

export default function App() {
  const auth = useAuth()
  const config = useSimulationConfig()
  return <MainLayout auth={auth}>
    <SimulationPage key={auth.session} config={config} signedIn={!!auth.user} showLogin={auth.showLogin}/>
  </MainLayout>
}
