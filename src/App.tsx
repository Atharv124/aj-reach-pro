import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Distribution from "./pages/Distribution";
import Printing from "./pages/Printing";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { ClickSpark } from "./components/ClickSpark";
import { RouteScroll } from "./components/RouteScroll";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <RouteScroll />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/distribution" element={<Distribution />} />
          <Route path="/printing" element={<Printing />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <WhatsAppButton />
      </BrowserRouter>
      <ClickSpark sparkColor="#7b0cff" sparkSize={10} sparkRadius={15} sparkCount={8} duration={400} easing="ease-out" extraScale={1} />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
