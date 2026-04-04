import Contact from "./auth/contact";

import Hero from "../component/shared/hero";
import Product from "./auth/product";
import Team from "./auth/team";

export default function Home() {
  return (
    <>
      
      <Hero />
      <Product />
      <Team/>
      <Contact />
    </>
  );
}
