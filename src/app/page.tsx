import { site } from "@/content/site";
import { getImageManifest } from "@/lib/images";
import { DAY_NAMES, WEEK_ORDER } from "@/lib/hours";
import { FindUs } from "@/components/FindUs";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Menu } from "@/components/Menu";
import { MotionProvider } from "@/components/motion";
import { PopularPicks } from "@/components/PopularPicks";
import { Remedies } from "@/components/Remedies";
import { Reviews } from "@/components/Reviews";
import { Ticker } from "@/components/Ticker";

function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "FoodEstablishment"],
    additionalType: "https://en.wikipedia.org/wiki/Juice_bar",
    name: site.name,
    url: site.url,
    image: `${site.url}/opengraph-image.png`,
    telephone: site.phone.tel,
    priceRange: site.priceRange,
    paymentAccepted: site.paymentAccepted,
    servesCuisine: ["Juice", "Smoothies", "Açaí bowls", "Protein shakes"],
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.links.googleMapsUrl,
    openingHoursSpecification: WEEK_ORDER.flatMap((d) => {
      const h = site.hours[d];
      return h ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: DAY_NAMES[d], opens: h.open, closes: h.close }] : [];
    }),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function Home() {
  const images = getImageManifest();
  return (
    <MotionProvider>
      <JsonLd />
      <Header />
      <Ticker />
      <main id="main">
        <Hero images={images} />
        <PopularPicks images={images} />
        <Remedies />
        <Menu />
        <HowItWorks />
        <Reviews />
        <FindUs images={images} />
      </main>
      <Footer />
      <div className="grain" aria-hidden />
    </MotionProvider>
  );
}
