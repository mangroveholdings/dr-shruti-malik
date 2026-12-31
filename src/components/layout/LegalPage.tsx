import React from "react";
import Link from "next/link";
import { NextSeo } from "next-seo";
import { FaArrowLeft } from "react-icons/fa";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";

type Props = {
  title: string;
  description: string;
  path: string;
  updated: string;
  children: React.ReactNode;
};

const LegalPage: React.FC<Props> = ({ title, description, path, updated, children }) => {
  const url = `https://drshrutimalik.com${path}`;
  const metaTitle = `${title} | Dr. Shruti Malik — Radix Cosmo Dental`;
  return (
    <div className="lg-root">
      <NextSeo
        title={metaTitle}
        description={description}
        canonical={url}
        openGraph={{ title: metaTitle, description, url }}
      />
      <Nav />
      <main className="lg-section lg-section-tight">
        <div className="lg-container">
          <Link href="/" className="lg-page-back"><FaArrowLeft /> Home</Link>
          <article className="lg-legal">
            <h1>{title}</h1>
            <p className="lg-legal-date">Last updated: {updated}</p>
            {children}
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LegalPage;
