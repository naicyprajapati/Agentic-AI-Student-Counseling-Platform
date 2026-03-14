import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import ChatWidget from './components/ChatWidget';
import Courses from './pages/Courses';
import BookingPage from './pages/BookingPage';
import PaymentPage from './pages/PaymentPage';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-deep-space text-white font-outfit">
      <Navbar />
      <main className="">
        <ChatWidget />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/counsellor" element={<div className="p-10 text-center">AI Counsellor Placeholder</div>} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
