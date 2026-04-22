import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import Weather from './pages/Weather'
import TaskManager from './pages/TaskManager'
import CropDisease from './pages/CropDisease'
import CropManagement from './pages/CropManagement'
import NewsAlerts from './pages/NewsAlerts'
import MarketInsights from './pages/MarketInsights'
import Mandi from './pages/Mandi'
import Community from './pages/Community'
import Shop from './pages/Shop'
import ExpertAdvice from './pages/ExpertAdvice'
import ExpenseManager from './pages/ExpenseManager'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="weather" element={<Weather />} />
          <Route path="tasks" element={<TaskManager />} />
          <Route path="crop-disease" element={<CropDisease />} />
          <Route path="crop-management" element={<CropManagement />} />
          <Route path="news" element={<NewsAlerts />} />
          <Route path="market-insights" element={<MarketInsights />} />
          <Route path="mandi" element={<Mandi />} />
          <Route path="community" element={<Community />} />
          <Route path="shop" element={<Shop />} />
          <Route path="expert-advice" element={<ExpertAdvice />} />
          <Route path="expenses" element={<ExpenseManager />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
