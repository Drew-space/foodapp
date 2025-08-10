import Nav from "./components/Nav"
import { About, Contact, DownloadApp, Footer, Hero, Offering, Product } from "./sections";

const App = () => {
  return (
    <>
      <Nav />
      <section className="max-w-[960px] container mx-auto">
        <Hero />
        <About/>
        <Offering/>
        <Product/>
        <DownloadApp/>
        <Contact/>
        <Footer />
      </section>
    </>
  );
}

export default App