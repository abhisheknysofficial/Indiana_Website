import Head from "next/head";
import dynamic from "next/dynamic";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import Menu from "@/components/Menu";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import BehindTheScenes from "@/components/BehindTheScenes";
import Reviews from "@/components/Reviews";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import { business } from "@/data/siteData";

const CustomCursor = dynamic(() => import("@/components/CustomCursor"), { ssr: false });

export default function Home() {
  return (
    <>
      <Head>
        <title>{`${business.fullName} — ${business.tagline} in ${business.city}`}</title>
        <meta
          name="description"
          content={`${business.fullName} in ${business.city}. ${business.tagline}. Grand Opening — All You Can Eat, Happy Hour Food, Vegetarian Options.`}
        />
      </Head>

      <CustomCursor />
      <Nav />
      <Hero />
      <Highlights />
      <Menu />
      <About />
      <Gallery />
      <BehindTheScenes />
      <Reviews />
      <Location />
      <Footer />
    </>
  );
}
