import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { HomePage } from "@/components/HomePage";
import useSalonData from "@/hooks/useSaloonData";

export default function Home() {
  const { salons, loading, error } = useSalonData();
  console.log(salons, loading, error);
  return (
    <div className="flex flex-col min-h-screen overflow-y-scroll hide-scrollbar">
      <Header />
      <HomePage />
      <Footer />
    </div>
  );
}
