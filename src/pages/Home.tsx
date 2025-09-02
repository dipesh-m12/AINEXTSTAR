import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { HomePage } from "@/components/HomePage";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <HomePage />
      <Footer />
    </div>
  );
}
