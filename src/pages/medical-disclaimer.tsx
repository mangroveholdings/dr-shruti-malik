import React from "react";
import Link from "next/link";
import LegalPage from "@/components/layout/LegalPage";
import info from "@utils/siteSettings/info.json";

export default function MedicalDisclaimer() {
  return (
    <LegalPage
      title="Medical Disclaimer"
      description="Important information about the dental content published on drshrutimalik.com."
      path="/medical-disclaimer"
      updated="31 December 2026"
    >
      <h2>General information only</h2>
      <p>
        The content on this website is for general information. It is not a
        diagnosis or a treatment plan, and it does not replace an examination by a
        qualified dentist or doctor. Please do not delay seeking care because of
        something you read here.
      </p>

      <h2>Results vary</h2>
      <p>
        Every patient is different. Treatment options, comfort, number of visits,
        recovery and results vary from person to person. Photographs, reviews and
        videos show individual experiences and do not guarantee a similar outcome.
        Your dentist will explain the benefits, risks and alternatives before
        treatment.
      </p>

      <h2>Booking and messages</h2>
      <p>
        Using this website, booking online or sending a message does not by itself
        create a doctor–patient relationship.
      </p>

      <h2>Emergencies</h2>
      <p>
        Do not use the booking calendar, email or WhatsApp for an emergency. For
        an urgent dental problem, call{" "}
        <a href={`tel:${info.contact.phn}`}>{info.contact.phn}</a>. For trouble
        breathing, heavy bleeding or a serious injury, call 112 or go to the
        nearest hospital.
      </p>

      <h2>Costs, insurance and panels</h2>
      <p>
        Costs and coverage depend on your treatment and your insurer or panel.
        Please confirm them with the clinic before treatment.
      </p>

      <h2>External links</h2>
      <p>
        We link to other websites for convenience and are not responsible for
        their content.
      </p>
      <p>
        See also our <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>
    </LegalPage>
  );
}
