import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import HomePage from './pages/HomePage'
import SignInPage from './pages/SignInPage'
import VenuePage from './pages/VenuePage'
import BookingPage from './pages/BookingPage'
import ListVenuePage from './pages/ListVenuePage'
// import ConfirmationPage from './pages/ConfirmationPage'
// import MyBookings from './pages/MyBookings'
import LoginPage from './pages/LogInPage'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      
      <main className="flex-1">
        <Routes>
          <Route path="/"               element={<HomePage />} />
          <Route path="/SignInPage"               element={<SignInPage />} />
          <Route path="/ListVenuePage"               element={<ListVenuePage />} />
          <Route path="/venues/:city"         element={<VenuePage />} />
          <Route path="/venues" element={<VenuePage />} />
          <Route path="/bookings/:venueId" element={<BookingPage />} />
          {/* <Route path="/confirmation"   element={<ConfirmationPage />} /> */}
          {/* <Route path="/booking/:id"    element={<BookingPage />} /> */}
          <Route path="/login"          element={<LoginPage />} />
        </Routes>
      </main>
      
    </div>
  )
}