import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import DashboardPage from "./screens/Dashboard";
import LoginPage from "./screens/login";
import OnboardingPage from "./screens/OnboardingInfo";
import SignupPage from "./screens/Signup";
import Layout from "./screens/layout/mainlayout";
import FinancialInsightsLanding from "./screens/landing";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<FinancialInsightsLanding/>} />

        <Route path="login" element={<LoginPage />} />
        <Route path="onboard" element={<OnboardingPage />} />
        <Route path="signup" element={<SignupPage />} />

        <Route path="/" element={<Layout />}>
          <Route index element={<DashboardPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
