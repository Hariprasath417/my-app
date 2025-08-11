import { Routes, Route } from "react-router-dom"
import Navbar from "./components/navbar.jsx"
import Footer from "./components/footer.jsx"
import Landing from "./pages/landing.jsx"
import Login from "./pages/auth/login.jsx"
import Signup from "./pages/auth/signup.jsx"
import Dashboard from "./pages/dashboard.jsx"
import Bookings from "./pages/bookings.jsx"
import { AuthProvider } from "./context/auth-context.jsx"
import Onboarding from "./pages/onboarding.jsx"
import DashboardManager from "./pages/dashboard-manager.jsx"
import DashboardAdmin from "./pages/dashboard-admin.jsx"
import FloorMapPage from "./pages/floor-map.jsx"
import BookPage from "./pages/book.jsx"
import RoomsPage from "./pages/rooms.jsx"
import RoomDetails from "./pages/room-details.jsx"
import PeopleDirectory from "./pages/people.jsx"
import TeamSchedule from "./pages/team-schedule.jsx"
import AdminBookings from "./pages/admin-bookings.jsx"
import AnalyticsPage from "./pages/analytics.jsx"
import SettingsPage from "./pages/settings.jsx"
import HelpCenter from "./pages/help.jsx"

export default function App() {
  return (
    <AuthProvider>
      <div className="app">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/onboarding" element={<Onboarding />} />

            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/dashboard-manager" element={<DashboardManager />} />
            <Route path="/dashboard-admin" element={<DashboardAdmin />} />

            <Route path="/floor-map" element={<FloorMapPage />} />
            <Route path="/book" element={<BookPage />} />
            <Route path="/rooms" element={<RoomsPage />} />
            <Route path="/rooms/:id" element={<RoomDetails />} />

            <Route path="/people" element={<PeopleDirectory />} />
            <Route path="/team-schedule" element={<TeamSchedule />} />

            <Route path="/admin-bookings" element={<AdminBookings />} />
            <Route path="/analytics" element={<AnalyticsPage />} />

            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/help" element={<HelpCenter />} />

            <Route path="/bookings" element={<Bookings />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  )
}
