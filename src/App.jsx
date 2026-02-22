import { Routes, Route } from "react-router-dom";
import styles from "./App.module.css";
import Navbar from "./components/layout/Navbar/Navbar";
import Footer from "./components/layout/Footer/Footer";
import Home from "./pages/Home/Home";
import RecipeDetail from "./pages/RecipeDetail/RecipeDetail";
import Favorites from "./pages/Favorites/Favorites";
import Contact from "./pages/Contact/Contact";
import ScrollToTop from "./components/common/ScrollToTop/ScrollToTop";

export default function App() {
  return (
    <div className={styles.app}>
      <Navbar />

      <main className={styles.main}>
        <ScrollToTop />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/receta/:id" element={<RecipeDetail />} />
          <Route path="/favoritos" element={<Favorites />} />
          <Route path="/contacto" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
