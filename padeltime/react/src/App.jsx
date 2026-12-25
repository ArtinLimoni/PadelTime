import Header from "./components/Header";
import Footer from "./components/Footer";
import CourtsPage from "./pages/CourtsPage";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <CourtsPage />
      </main>
      <Footer />
    </div>
  );
}
