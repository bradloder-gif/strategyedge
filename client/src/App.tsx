import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import BusinessTransformation from "./pages/BusinessTransformation";
import CorporateStrategy from "./pages/CorporateStrategy";
import GrowthInnovation from "./pages/GrowthInnovation";
import InterimAdvisory from "./pages/InterimAdvisory";
import MarketReviews from "./pages/MarketReviews";
import MergersAcquisitions from "./pages/MergersAcquisitions";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/interim-executive-advisory"} component={InterimAdvisory} />
      <Route path={"/interim-executive-advisory/"} component={InterimAdvisory} />
      <Route path={"/mergers-acquisitions"} component={MergersAcquisitions} />
      <Route path={"/mergers-acquisitions/"} component={MergersAcquisitions} />
      <Route path={"/corporate-strategy"} component={CorporateStrategy} />
      <Route path={"/corporate-strategy/"} component={CorporateStrategy} />
      <Route path={"/market-reviews-due-diligence"} component={MarketReviews} />
      <Route path={"/market-reviews-due-diligence/"} component={MarketReviews} />
      <Route path={"/business-transformation"} component={BusinessTransformation} />
      <Route path={"/business-transformation/"} component={BusinessTransformation} />
      <Route path={"/growth-innovation"} component={GrowthInnovation} />
      <Route path={"/growth-innovation/"} component={GrowthInnovation} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
