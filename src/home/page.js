import Header from "../app/components/header";
import Hero from "./components/hero";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <Hero />
      </main>
    </>
  );
}

