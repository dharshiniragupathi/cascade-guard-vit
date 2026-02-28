import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppLayout } from "@/components/AppLayout";
import Dashboard from "./pages/Dashboard";
import Tier1Manufacturer from "./pages/Tier1Manufacturer";
import Tier2Distributor from "./pages/Tier2Distributor";
import Tier3Logistics from "./pages/Tier3Logistics";
import Tier4Wholesaler from "./pages/Tier4Wholesaler";
import Tier5Retailer from "./pages/Tier5Retailer";
import CascadeExposure from "./pages/CascadeExposure";
import GraphNetwork from "./pages/GraphNetwork";
import LogisticsMonitor from "./pages/LogisticsMonitor";
import RiskScoring from "./pages/RiskScoring";
import AlertsWarnings from "./pages/AlertsWarnings";
import FraudForecasting from "./pages/FraudForecasting";
import Analytics from "./pages/Analytics";
import AuditTrail from "./pages/AuditTrail";
import AIMethodology from "./pages/AIMethodology";
import EndUsers from "./pages/EndUsers";
import SettingsPage from "./pages/SettingsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tier1" element={<Tier1Manufacturer />} />
            <Route path="/tier2" element={<Tier2Distributor />} />
            <Route path="/tier3-logistics" element={<Tier3Logistics />} />
            <Route path="/tier4" element={<Tier4Wholesaler />} />
            <Route path="/tier5" element={<Tier5Retailer />} />
            <Route path="/cascade" element={<CascadeExposure />} />
            <Route path="/graph" element={<GraphNetwork />} />
            <Route path="/logistics" element={<LogisticsMonitor />} />
            <Route path="/risk-scoring" element={<RiskScoring />} />
            <Route path="/alerts" element={<AlertsWarnings />} />
            <Route path="/forecasting" element={<FraudForecasting />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/audit" element={<AuditTrail />} />
            <Route path="/ai-methodology" element={<AIMethodology />} />
            <Route path="/end-users" element={<EndUsers />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
