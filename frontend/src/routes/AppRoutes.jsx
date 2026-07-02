import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Loader from "@/components/common/Loader";
import ProtectedRoute from "./ProtectedRoute";
import AdminRoute from "./AdminRoute";

const Home = lazy(() => import("@/pages/Home"));
const Signup = lazy(() => import("@/pages/Signup"));
const Login = lazy(() => import("@/pages/Login"));
const QuestionDetails = lazy(() => import("@/pages/QuestionDetails"));
const AskQuestion = lazy(() => import("@/pages/AskQuestion"));
const AdminDashboard = lazy(() => import("@/pages/AdminDashboard"));
const NotFound = lazy(() => import("@/pages/NotFound"));

function AppRoutes({ user, setUser }) {
    return (
        <Suspense fallback={<Loader />}>
            <Routes>
                <Route path='/' element={<Home user={user} />} />
                <Route path='/signup' element={<Signup />} />
                <Route path='/login' element={<Login user={user} setUser={setUser} />} />
                <Route path='/question/details/:slug' element={<QuestionDetails user={user} />} />

                <Route path='/ask/question' element={
                    <ProtectedRoute user={user}>
                        <AskQuestion />
                    </ProtectedRoute>
                } />

                <Route path='/admin/dashboard' element={
                    <AdminRoute user={user}>
                        <AdminDashboard user={user} />
                    </AdminRoute>
                } />

                <Route path="*" element={<NotFound />} />
            </Routes>
        </Suspense>
    )
}

export default AppRoutes;
