import { Route, Routes } from 'react-router-dom';
import { Shell } from './components/Layout';
import Login from './pages/Login';
import Guide from './pages/Guide';
import NotFound from './pages/NotFound';
import Home from './pages/Home';
import Search from './pages/Search';
import ProviderPage from './pages/ProviderPage';
import EnquireForm from './pages/EnquireForm';
import MyEnquiries from './pages/MyEnquiries';
import EnquiryDetail from './pages/EnquiryDetail';
import Dashboard from './pages/Dashboard';
import MyListings from './pages/MyListings';
import ListingForm from './pages/ListingForm';
import Inbox from './pages/Inbox';
import InboxDetail from './pages/InboxDetail';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* Screens for both roles */}
      <Route element={<Shell />}>
        <Route path="/guide" element={<Guide />} />
        <Route path="/provider/:id" element={<ProviderPage />} />
      </Route>

      {/* Searching business */}
      <Route element={<Shell allow="searcher" />}>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/enquire/:listingId" element={<EnquireForm />} />
        <Route path="/enquiries" element={<MyEnquiries />} />
        <Route path="/enquiries/:id" element={<EnquiryDetail />} />
      </Route>

      {/* Listing company */}
      <Route element={<Shell allow="provider" />}>
        <Route path="/provider" element={<Dashboard />} />
        <Route path="/provider/listings" element={<MyListings />} />
        <Route path="/provider/listings/new" element={<ListingForm />} />
        <Route path="/provider/listings/:id/edit" element={<ListingForm />} />
        <Route path="/provider/enquiries" element={<Inbox />} />
        <Route path="/provider/enquiries/:id" element={<InboxDetail />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
