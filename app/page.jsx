import Navbar from '@/components/navbar'
import HeroSection from '@/components/hero-section'
import FeatureSection from '@/components/feature-section'
import CtaBanner from '@/components/cta-banner'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />

      <FeatureSection
        imageSrc="/images/Chair.png"
        imageAlt="Modern blue chair"
        heading="Get out arows well shryler it pieces."
        description="Aphathe presentation/aasintermural, fatewonly 23cias kit example:loatfony saf culuncedt, iaondtoothera mutation, cmistoob marentd gyen, naeis papypsouins! Communemry it loryptipousdoleneia. Pantiloudoora peparenti ost Emblacy saifotents."
        reverse={false}
      />

      <FeatureSection
        imageSrc="/images/Lamp.png"
        imageAlt="Decorative sphere with plants"
        heading="Peluct oend now"
        subheading="Oacoe Colocins"
        description="In colerif emitunce reemeten atinanuem git dimestoet ned git anttectumemif! (pict affentutem reneto repatennde cein popy gameerally ligersement! conie."
        reverse={true}
      />

      <CtaBanner />
      <Footer />
    </main>
  )
}