import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';
import PublicLayout from './layouts/PublicLayout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetails from './pages/ServiceDetails';
import ProviderDetails from './pages/ProviderDetails';
import Contact from './pages/Contact';
import Login from './pages/Login';
import RegisterCustomer from './pages/RegisterCustomer';
import RegisterProvider from './pages/RegisterProvider';
import NotFound from './pages/NotFound';
import CustomerLayout from './dashboards/customer/CustomerLayout';
import CustomerOverview from './dashboards/customer/Overview';
import CustomerBrowse from './dashboards/customer/BrowseServices';
import CustomerBookings from './dashboards/customer/MyBookings';
import CustomerBookingDetails from './dashboards/customer/BookingDetails';
import CustomerNotifications from './dashboards/customer/Notifications';
import CustomerReviews from './dashboards/customer/MyReviews';
import CustomerComplaints from './dashboards/customer/Complaints';
import CustomerProfile from './dashboards/customer/ProfileSettings';
import ProviderLayout from './dashboards/provider/ProviderLayout';
import ProviderOverview from './dashboards/provider/Overview';
import MyServices from './dashboards/provider/MyServices';
import ServiceFormPage from './dashboards/provider/ServiceFormPage';
import ManageAvailability from './dashboards/provider/ManageAvailability';
import BookingRequests from './dashboards/provider/BookingRequests';
import UpcomingJobs from './dashboards/provider/UpcomingJobs';
import CompletedJobs from './dashboards/provider/CompletedJobs';
import ProviderReviews from './dashboards/provider/Reviews';
import ProviderNotifications from './dashboards/provider/Notifications';
import ProviderProfile from './dashboards/provider/ProfileSettings';
import AdminLayout from './dashboards/admin/AdminLayout';
import AdminOverview from './dashboards/admin/Overview';
import ManageUsers from './dashboards/admin/ManageUsers';
import ManageProviders from './dashboards/admin/ManageProviders';
import ApprovalRequests from './dashboards/admin/ApprovalRequests';
import ManageCategories from './dashboards/admin/ManageCategories';
import ManageServices from './dashboards/admin/ManageServices';
import AllBookings from './dashboards/admin/AllBookings';
import ComplaintsManagement from './dashboards/admin/ComplaintsManagement';
import Reports from './dashboards/admin/Reports';

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <ScrollToTop />
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:id" element={<ServiceDetails />} />
              <Route path="/providers/:id" element={<ProviderDetails />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register/customer" element={<RegisterCustomer />} />
              <Route path="/register/provider" element={<RegisterProvider />} />
              <Route path="*" element={<NotFound />} />
            </Route>
            <Route path="/customer" element={<ProtectedRoute role="customer"><CustomerLayout /></ProtectedRoute>}>
              <Route index element={<CustomerOverview />} />
              <Route path="browse" element={<CustomerBrowse />} />
              <Route path="bookings" element={<CustomerBookings />} />
              <Route path="bookings/:id" element={<CustomerBookingDetails />} />
              <Route path="notifications" element={<CustomerNotifications />} />
              <Route path="reviews" element={<CustomerReviews />} />
              <Route path="complaints" element={<CustomerComplaints />} />
              <Route path="profile" element={<CustomerProfile />} />
            </Route>
            <Route path="/provider" element={<ProtectedRoute role="provider"><ProviderLayout /></ProtectedRoute>}>
              <Route index element={<ProviderOverview />} />
              <Route path="services" element={<MyServices />} />
              <Route path="services/new" element={<ServiceFormPage />} />
              <Route path="services/:id/edit" element={<ServiceFormPage />} />
              <Route path="availability" element={<ManageAvailability />} />
              <Route path="requests" element={<BookingRequests />} />
              <Route path="upcoming" element={<UpcomingJobs />} />
              <Route path="completed" element={<CompletedJobs />} />
              <Route path="reviews" element={<ProviderReviews />} />
              <Route path="notifications" element={<ProviderNotifications />} />
              <Route path="profile" element={<ProviderProfile />} />
            </Route>
            <Route path="/admin" element={<ProtectedRoute role="admin"><AdminLayout /></ProtectedRoute>}>
              <Route index element={<AdminOverview />} />
              <Route path="users" element={<ManageUsers />} />
              <Route path="providers" element={<ManageProviders />} />
              <Route path="approvals" element={<ApprovalRequests />} />
              <Route path="categories" element={<ManageCategories />} />
              <Route path="services" element={<ManageServices />} />
              <Route path="bookings" element={<AllBookings />} />
              <Route path="complaints" element={<ComplaintsManagement />} />
              <Route path="reports" element={<Reports />} />
            </Route>
          </Routes>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
