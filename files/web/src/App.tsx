import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import StoryPage from "./pages/StoryPage";
import ProductPage from "./pages/ProductPage";
import SciencePage from "./pages/SciencePage";
import CollectionsPage from "./pages/CollectionsPage";
import GalleryPage from "./pages/GalleryPage";
import BundlesPage from "./pages/BundlesPage";
import SupportPage from "./pages/SupportPage";
import { Layout } from "./components/layout/Layout";

const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route path="/" element={<HomePage />} />
      <Route path="/story" element={<StoryPage />} />
      <Route path="/product" element={<ProductPage />} />
      <Route path="/science" element={<SciencePage />} />
      <Route path="/collections" element={<CollectionsPage />} />
      <Route path="/gallery" element={<GalleryPage />} />
      <Route path="/bundles" element={<BundlesPage />} />
      <Route path="/support" element={<SupportPage />} />
    </Route>
  </Routes>
);

export default App;
