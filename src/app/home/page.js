import Header from "../components/header";
import Hero from "./components/hero";
import Trending from "./components/trending";
import MoreReasons from "./components/more_reasons";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <Hero />
        <Trending />
        <MoreReasons />
      </main>
    </>
  );
}
