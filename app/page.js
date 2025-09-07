import Hero from './components/Hero';
import Tokenomics from './components/Tokenomics';
import HowToBuy from './components/HowToBuy';
import TrustCommunity from './components/TrustCommunity';
//import Roadmap from './components/Roadmap';

export default function HomePage() {
  return (
    <div>
      <section id="hero">
        <Hero />
      </section>

      <section id="tokenomics" className="py-16">
        <Tokenomics />
      </section>

     
<section id="howtobuy" className="py-16">
  <HowToBuy />
</section>

<section id="community" className="py-16">
  <TrustCommunity />
</section>

{/*<section id="roadmap" className="py-16">
  <Roadmap />
</section>
*/}

    </div> 
  );
}
