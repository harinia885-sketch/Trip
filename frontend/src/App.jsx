import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { getTheme } from "./theme/theme";
import { Layout } from "./components/layout/Layout";
import { TravelInsights } from "./pages/TravelInsights";
import { SmartPlan } from "./pages/SmartPlan";
import {LiveJourney} from "./pages/LiveJourney";
import {Copilot} from "./pages/Copilot";
import Wallet from "./pages/Wallet";
import  {Safety} from "./pages/Safety";
import OtherPages from "./pages/OtherPages";
import { PlaceholderPage } from "./pages/Placeholder";
import { Bookings } from "./pages/Bookings";
export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  const t = getTheme(darkMode);

  const placeholder = (title, icon) => (
    <PlaceholderPage title={title} icon={icon} t={t} />
  );

  return (
    <BrowserRouter>
      <Layout
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        t={t}
      >
        <Routes>
          {/* Main Dashboard */}
          <Route
            path="/"
            element={<SmartPlan t={t} />}
          />

          {/* Live Journey */}
          <Route
            path="/live"
            element={<LiveJourney t={t} />}
          />

          {/* AI Copilot */}
          <Route
            path="/copilot"
            element={<Copilot t={t} />}
          />

          {/* Wallet */}
          <Route
            path="/wallet"
            element={<Wallet t={t} />}
          />

          {/* Safety */}
          <Route
            path="/safety"
            element={<Safety t={t} />}
          />

          {/* Other Pages */}
          <Route
            path="/profile"
            element={<OtherPages title="Profile" icon="👤" t={t} />}
          />

          <Route
            path="/settings"
            element={<OtherPages title="Settings" icon="⚙️" t={t} />}
          />

          <Route
            path="/rewards"
            element={<OtherPages title="Rewards" icon="🏅" t={t} />}
          />

          <Route
            path="/carbon"
            element={<OtherPages title="Carbon Dashboard" icon="🌿" t={t} />}
          />

          <Route
            path="/parking"
            element={<OtherPages title="Parking" icon="🅿️" t={t} />}
          />

          <Route
            path="/favourites"
            element={<OtherPages title="Favourites" icon="❤️" t={t} />}
          />

          {/* Existing Placeholder Pages */}
            <Route
    path="/bookings"
    element={<Bookings t={t} />}
  />

  <Route
  path="/insights"
  element={<TravelInsights t={t} />}
/>

  <Route
    path="/help"
    element={placeholder("Help & Support", "❓")}
  />
          {/* 404 */}
          <Route
            path="*"
            element={placeholder("Page Not Found", "🚫")}
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}