import { Routes, Route, useLocation } from "react-router-dom";

import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import ForgotPassword from "../pages/ForgotPassword/ForgotPassword";
import ResetPassword from "../pages/ResetPassword/ResetPassword";
import VerifyEmail from "../pages/VerifyEmail/VerifyEmail";
import Events from "../pages/Events/Events";
import EventDetail from "../pages/EventDetail/EventDetail";
import SeatSelection from "../pages/SeatSelection/SeatSelection";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";
import Profile from "../pages/Profile/Profile";
import Cart from "../pages/Cart/Cart";
import Checkout from "../pages/Checkout/Checkout";
import PaymentSuccess from "../pages/PaymentSuccess/PaymentSuccess";
import AdminLayout from "../admin/layout/AdminLayout";
import Dashboard from "../admin/pages/Dashboard/Dashboard";
import Category from "../admin/pages/Category/Category";
import Event from "../admin/pages/Event/Event";
import Venue from "../admin/pages/Venue/Venue";
import Hall from "../admin/pages/Hall/Hall";
import Organizer from "../admin/pages/Organizer/Organizer";
import TicketTypes from "../admin/pages/TicketTypes/TicketTypes";
import Orders from "../admin/pages/Order/Order";
import Reviews from "../admin/pages/Reviews/Reviews";
import Chat from "../components/Chat/AIChat";
import ProtectedRoute from "./ProtectedRoute";
import MyTickets from "../pages/MyTickets/MyTickets";


export default function AppRouter() {

    const location = useLocation();

    const hideChat =
        location.pathname.startsWith("/admin") ||
        location.pathname === "/login" ||
        location.pathname === "/register" ||
        location.pathname === "/forgot-password" ||
        location.pathname === "/reset-password";

    return (
        <>
            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/events" element={<Events />} />
                <Route path="/event/:id" element={<EventDetail />} />
                <Route path="/events/:id/seats" element={<SeatSelection />} />
                <Route path="/payment/success" element={<PaymentSuccess />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/cart" element={<Cart />} />

                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/verify-email" element={<VerifyEmail />} />

                <Route path="/profile" element={<Profile />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/my-tickets" element={<MyTickets />} />
                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute>
                            <AdminLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route index element={<Dashboard />} />
                    <Route path="events" element={<Event />} />
                    <Route path="categories" element={<Category />} />
                    <Route path="venues" element={<Venue />} />
                    <Route path="halls" element={<Hall />} />
                    <Route path="organizers" element={<Organizer />} />
                    <Route path="ticket-types" element={<TicketTypes />} />
                    <Route path="orders" element={<Orders />} />
                    <Route path="reviews" element={<Reviews />} />
                </Route>

            </Routes>

            {!hideChat && <Chat />}
        </>
    );
}