import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Generate from './pages/Generate'

function App() {
  return (
    <div className="app-shell flex min-h-screen flex-col text-slate-900">
      <Header />
      <main className="flex-1 px-4 pb-12 pt-6 md:px-6 lg:px-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/generate" element={<Generate />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
