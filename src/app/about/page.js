import "@/styles/about/about.css";
import AboutContent from "@/components/about/AboutContent";
import AboutImages from "@/components/about/AboutImages";
import { metadata } from "@/config/aboutMetadata";
export { metadata };

export default function AboutPage() {
  return (
    <div className="container">
      <section className="about">
        <AboutImages />
        <AboutContent />
      </section>
    </div>
  );
}
