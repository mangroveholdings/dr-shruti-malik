import React from "react";
import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import { NextSeo } from "next-seo";
import { FaArrowLeft, FaCalendarAlt, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import areas, { Area } from "@utils/siteSettings/areas";
import treatments from "@utils/siteSettings/treatments";
import info from "@utils/siteSettings/info.json";

type Popular = { slug: string; title: string; icon: string; subheadline: string };
type Props = { area: Area; popular: Popular[] };

export const getStaticPaths: GetStaticPaths = () => ({
  paths: areas.map((a) => ({ params: { area: a.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = ({ params }) => {
  const area = areas.find((a) => a.slug === params?.area);
  if (!area) return { notFound: true };
  const popular = treatments
    .filter((t) => area.popularSlugs.includes(t.slug))
    .map(({ slug, title, icon, subheadline }) => ({ slug, title, icon, subheadline }));
  return { props: { area, popular } };
};

export default function AreaPage({ area, popular }: Props) {
  const url = `https://drshrutimalik.com/dentist/${area.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: area.metaTitle,
    description: area.metaDescription,
    about: { "@id": "https://drshrutimalik.com/#practice" },
    isPartOf: { "@id": "https://drshrutimalik.com/#website" },
    inLanguage: "en-IN",
  };

  return (
    <div className="lg-root">
      <NextSeo
        title={area.metaTitle}
        description={area.metaDescription}
        canonical={url}
        openGraph={{ title: area.metaTitle, description: area.metaDescription, url }}
      />
      <Head>
        <script
          key="area-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>
      <Nav />

      <section className="lg-tx-hero">
        <div className="lg-container">
          <Link href="/" className="lg-page-back"><FaArrowLeft /> Home</Link>
          <div className="lg-area-hero">
            <h1 className="lg-tx-headline">Dentist near {area.name}</h1>
            <p className="lg-tx-subheadline">{area.intro}</p>
            <div className="lg-tx-hero-ctas">
              <Link href="/#book-an-appointment" className="lg-btn lg-btn-primary">
                <FaCalendarAlt /> Book Appointment
              </Link>
              <a href={`tel:${info.contact.phn}`} className="lg-btn lg-btn-dark">
                <FaPhoneAlt /> {info.contact.phn}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="lg-section lg-section-tight">
        <div className="lg-container">
          <div className="lg-tx-two-col">
            <div>
              <h2 className="lg-area-heading">Getting here from {area.name}</h2>
              <ol className="lg-tx-step-list">
                {area.metro.map((step, i) => (
                  <li className="lg-tx-step" key={step}>
                    <span className="lg-tx-step-num">{i + 1}</span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
              <p className="lg-area-text">{area.road} {info.directions.parking}</p>
              <a
                href={info.contact.directionsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="lg-btn lg-btn-ghost"
              >
                <FaMapMarkerAlt /> Get Directions
              </a>
            </div>
            <div>
              <h2 className="lg-area-heading">Your dentist</h2>
              <p className="lg-area-text">
                Dr. Shruti Malik is a BDS, MDS (Endodontics) with 13+ years of
                experience and a gold medal in Endodontics. She heads the dental
                department at Malik Radix Healthcare, an NABH-accredited hospital.
              </p>
              <p className="lg-area-text">
                <strong>Address:</strong> {info.contact.address}
                <br />
                <strong>Hours:</strong> Monday to Saturday, 10:00 AM – 2:00 PM and
                6:00 PM – 8:30 PM
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="lg-section lg-section-tight">
        <div className="lg-container">
          <div className="lg-section-head">
            <h2 className="lg-section-title">Treatments to <em>Explore</em></h2>
          </div>
          <div className="lg-tx-related-grid">
            {popular.map((t) => (
              <Link key={t.slug} href={`/treatments/${t.slug}`} className="lg-tx-related-card">
                <img src={t.icon} alt="" width={40} height={40} />
                <div>
                  <strong>{t.title}</strong>
                  <span>{t.subheadline.split("—")[0].trim()}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="lg-section lg-section-tight">
        <div className="lg-container">
          <div className="lg-section-head">
            <h2 className="lg-section-title">Common <em>Questions</em></h2>
          </div>
          <div className="lg-area-faqs">
            {area.faqs.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
