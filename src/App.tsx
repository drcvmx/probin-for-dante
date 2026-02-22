import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import ProjectPage from "./pages/ProjectPage";
import NiuaPage from "./pages/projects/NiuaPage";
import UnicoPriveePage from "./pages/projects/UnicoPriveePage";
import BelgicaPage from "./pages/projects/BelgicaPage";
import ChapultepecPage from "./pages/projects/ChapultepecPage";
import PirineosPage from "./pages/projects/PirineosPage";
import EmperadoresPage from "./pages/projects/EmperadoresPage";
import AntillasPage from "./pages/projects/AntillasPage";
import PrivadaPortalesPage from "./pages/projects/PrivadaPortalesPage";
import NotFound from "./pages/NotFound";
import ProbinPitch2026 from "./pages/interno/ProbinPitch2026";
import Login from "./pages/Login";
import ResetPassword from "./pages/ResetPassword";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/layout/Navbar";
import ScrollToTop from "./components/common/ScrollToTop";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Home page with default Navbar */}
          <Route path="/" element={
            <>
              <Navbar />
              <Index />
            </>
          } />
          {/* Auth routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/dashboard" element={<Dashboard />} />
          {/* Project dedicated pages */}
          <Route path="/proyecto/niua" element={<NiuaPage />} />
          <Route path="/proyecto/unico-privee" element={<UnicoPriveePage />} />
          <Route path="/proyecto/belgica" element={<BelgicaPage />} />
          <Route path="/proyecto/chapultepec" element={<ChapultepecPage />} />
          <Route path="/proyecto/pirineos" element={<PirineosPage />} />
          <Route path="/proyecto/emperadores" element={<EmperadoresPage />} />
          <Route path="/proyecto/antillas" element={<AntillasPage />} />
          <Route path="/proyecto/privada-portales" element={<PrivadaPortalesPage />} />
          {/* Internal pitch - hidden from navigation */}
          <Route path="/interno/pitch-2026" element={<ProbinPitch2026 />} />
          {/* Other project pages use the generic ProjectPage */}
          <Route path="/proyecto/:slug" element={<ProjectPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
