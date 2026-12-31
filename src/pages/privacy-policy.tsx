import React from "react";
import Link from "next/link";
import LegalPage from "@/components/layout/LegalPage";
import info from "@utils/siteSettings/info.json";

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="How Dr. Shruti Malik and Radix Cosmo Dental collect, use and protect information shared through drshrutimalik.com."
      path="/privacy-policy"
      updated="31 December 2026"
    >
      <p>
        This policy explains how Dr. Shruti Malik and Radix Cosmo Dental, part of
        Malik Radix Healthcare, handle personal information shared through this
        website.
      </p>

      <h2>Information we receive</h2>
      <ul>
        <li>
          <strong>Appointments:</strong> the details you enter in the booking
          calendar, such as your name, contact details and chosen time.
        </li>
        <li>
          <strong>Messages and calls:</strong> what you share with us by phone,
          WhatsApp or email.
        </li>
        <li>
          <strong>Website use:</strong> technical details such as your device,
          browser, pages viewed, clicks and scrolling.
        </li>
      </ul>
      <p>
        Please do not send detailed medical records through the booking calendar.
        You can share them with the dental team at your visit.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To arrange, confirm or change your appointment</li>
        <li>To answer your questions and provide dental care</li>
        <li>To keep records we are required to keep by law</li>
        <li>To understand how the website is used and improve it</li>
      </ul>

      <h2>Services this website uses</h2>
      <p>
        These providers may receive information when you use the related feature,
        and may process it outside India under their own privacy policies.
      </p>
      <ul>
        <li><strong>Calendly</strong> for appointment booking</li>
        <li><strong>WhatsApp</strong> when you choose to message us</li>
        <li><strong>Microsoft Clarity</strong> for website usage analytics, including session recordings</li>
        <li><strong>Google</strong> for maps, fonts, reviews and YouTube videos</li>
        <li><strong>Vercel</strong> for website hosting</li>
      </ul>
      <p>
        Some of these services use cookies or similar technologies. You can block
        or delete cookies in your browser settings, though some features may then
        stop working.
      </p>

      <h2>Sharing</h2>
      <p>
        Your information is shared with the clinic staff who need it for your
        appointment or care, with the providers listed above, and with authorities
        where the law requires it.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep information for as long as it is needed for the purposes above, or
        for as long as the law requires.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask to see, correct or delete your personal information, or
        withdraw your consent, by contacting us. Some records may have to be kept
        by law. For a child, a parent or guardian should book and share details.
      </p>

      <h2>Contact</h2>
      <p>
        For privacy questions or complaints, email{" "}
        <a href={`mailto:${info.contact.email}`}>{info.contact.email}</a>, call{" "}
        <a href={`tel:${info.contact.phn}`}>{info.contact.phn}</a>, or write to{" "}
        {info.contact.address}.
      </p>
      <p>
        See also our <Link href="/medical-disclaimer">Medical Disclaimer</Link>.
      </p>
    </LegalPage>
  );
}
