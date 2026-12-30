export interface Area {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  metro: string[];
  road: string;
  popularSlugs: string[];
  faqs: { q: string; a: string }[];
}

const areas: Area[] = [
  {
    slug: "laxmi-nagar",
    name: "Laxmi Nagar",
    metaTitle: "Dentist near Laxmi Nagar, East Delhi | Dr. Shruti Malik",
    metaDescription:
      "Looking for a dentist near Laxmi Nagar? Dr. Shruti Malik, MDS Endodontist, is one metro stop away at Nirman Vihar. Root canal, whitening, braces & more.",
    intro:
      "Radix Cosmo Dental is in Nirman Vihar, one Blue Line stop from Laxmi Nagar. If a toothache is interrupting classes or work, our evening session (6:00 PM – 8:30 PM, Monday to Saturday) lets you be seen without giving up the day.",
    metro: [
      "Board the Blue Line at Laxmi Nagar towards Vaishali.",
      "Get off at the next station, Nirman Vihar.",
      "Leave by Gate 4. The clinic is at C-217/218, near the exit.",
    ],
    road: "By road, follow Vikas Marg from Laxmi Nagar towards Nirman Vihar.",
    popularSlugs: ["root-canal-treatment", "dental-fillings", "wisdom-tooth-extraction"],
    faqs: [
      {
        q: "How far is the clinic from Laxmi Nagar metro station?",
        a: "One stop. Take the Blue Line towards Vaishali, get off at Nirman Vihar and use Gate 4.",
      },
      {
        q: "Can I visit after work or coaching classes?",
        a: "Yes. The clinic is open from 6:00 PM to 8:30 PM, Monday to Saturday, as well as 10:00 AM to 2:00 PM. Booking ahead is recommended.",
      },
    ],
  },
  {
    slug: "preet-vihar",
    name: "Preet Vihar",
    metaTitle: "Dentist near Preet Vihar, East Delhi | Dr. Shruti Malik",
    metaDescription:
      "Dentist near Preet Vihar: Dr. Shruti Malik and a team of dental specialists at Radix Cosmo Dental, Nirman Vihar. Implants, crowns, kids' dentistry & more.",
    intro:
      "Preet Vihar and Nirman Vihar are neighbouring stops on the Blue Line, which makes Radix Cosmo Dental a practical choice for the whole family. Adults and children can be treated in the same clinic, with a dedicated kids' chamber and specialists in orthodontics, oral surgery and paediatric dentistry.",
    metro: [
      "Board the Blue Line at Preet Vihar towards Dwarka.",
      "Get off at the next station, Nirman Vihar.",
      "Leave by Gate 4. The clinic is at C-217/218, near the exit.",
    ],
    road: "By road, follow Vikas Marg from Preet Vihar towards Nirman Vihar.",
    popularSlugs: ["dental-implants", "dental-bridges-crowns", "paediatric-dentistry"],
    faqs: [
      {
        q: "Is there a children's dentist near Preet Vihar?",
        a: "Yes. Dr. Soumya Taneja, MDS in Pedodontics & Preventive Dentistry, is part of our team, and the clinic has a dedicated kids' chamber.",
      },
      {
        q: "How do I reach the clinic from Preet Vihar?",
        a: "It is one stop on the Blue Line towards Dwarka. Get off at Nirman Vihar and use Gate 4.",
      },
    ],
  },
  {
    slug: "mayur-vihar",
    name: "Mayur Vihar",
    metaTitle: "Dentist near Mayur Vihar, East Delhi | Dr. Shruti Malik",
    metaDescription:
      "Dentist for Mayur Vihar patients: MDS Endodontist Dr. Shruti Malik at Radix Cosmo Dental, Nirman Vihar. Metro directions, root canal, aligners & smile makeovers.",
    intro:
      "For Mayur Vihar residents who want specialist care, such as a root canal by an MDS Endodontist or aligners planned by an MDS Orthodontist, Radix Cosmo Dental is a short metro journey away in Nirman Vihar. For treatment that needs several visits, tell us your schedule and we will help you plan the appointments.",
    metro: [
      "From Mayur Vihar-I, take the Blue Line towards Dwarka and get off at Yamuna Bank.",
      "Change to the Blue Line towards Vaishali and get off at Nirman Vihar.",
      "Leave by Gate 4. The clinic is at C-217/218, near the exit.",
    ],
    road: "By road, use the Get Directions link for the best route from your part of Mayur Vihar.",
    popularSlugs: ["root-canal-treatment", "braces-and-aligners", "cosmetic-dentistry"],
    faqs: [
      {
        q: "Do I need to change metro lines from Mayur Vihar-I?",
        a: "You stay on the Blue Line but change branches at Yamuna Bank. Take a Vaishali-bound train from there to Nirman Vihar.",
      },
      {
        q: "Can a root canal be completed in one visit?",
        a: "Often, yes, in uncomplicated cases. Dr. Shruti Malik will confirm after examining the tooth and reviewing your X-ray.",
      },
    ],
  },
];

export default areas;
