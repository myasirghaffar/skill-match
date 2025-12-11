import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { HelmetProvider } from "react-helmet-async";
import ProtectedRoute from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import Explorer from "./pages/Explorer";
import Missions from "./pages/Missions";
import MissionDetail from "./pages/MissionDetail";
import Dashboard from "./pages/Dashboard";
import AuthPage from "./pages/AuthPage";
import Onboarding from "./pages/Onboarding";
import Profile from "./pages/Profile";
import PublicStudentProfile from "./pages/PublicStudentProfile";
import Messages from "./pages/Messages";
import NotFound from "./pages/NotFound";
import ClientMissions from "./pages/ClientMissions";
import PaymentDashboard from "./pages/PaymentDashboard";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import Blog from "./pages/Blog";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/explorer" element={<Explorer />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/profile/:id" element={<PublicStudentProfile />} />
            <Route path="/students/:id" element={<PublicStudentProfile />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route path="/missions" element={<Missions />} />
            <Route
              path="/my-missions"
              element={
                <ProtectedRoute>
                  <ClientMissions />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/messages"
              element={
                <ProtectedRoute>
                  <Messages />
                </ProtectedRoute>
              }
            />
            <Route
              path="/payments"
              element={
                <ProtectedRoute>
                  <PaymentDashboard />
                </ProtectedRoute>
              }
            />
            <Route path="/missions/:id" element={<MissionDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  </HelmetProvider>
);

export default App;
