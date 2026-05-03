import { 
  faGem, 
  faFileContract, 
  faChartLine, 
  faMapMarkedAlt, 
  faHandshake, 
  faUserCheck, 
  faShieldAlt, 
  faBuilding
} from '@fortawesome/free-solid-svg-icons';

export const EDENFIELDS_REALTY_DATA = {
  brandName: "Edenfields Realty Ltd",
  logo: "ER",
  colors: {
    primary: "#013220",
    secondary: "#FFFFFF",
    accent: "#D4AF37",
    button: "#1B5E20"
  },

  hero: {
    heading: "Secure Your Future with Verified Land in Ibadan",
    description: "Build a legacy with peace of mind. We specialize in providing verified, affordable land and property investments with guaranteed titles and high ROI potential.",
    ctaPrimary: "Explore Listings",
    ctaSecondary: "Get Free Consultation"
  },

  about: {
    shortDescription: "Edenfields Realty Ltd is a premier real estate development company in Ibadan, focused on bridging the gap between investors and secure, stress-free property ownership.",
    mission: "To empower individuals with wealth-creating real estate opportunities through integrity and professional excellence.",
    values: ["Integrity", "Innovation", "Client-Centricity", "Transparency"],
    whyUs: "We eliminate the 'Omonile' risk. Every property in our portfolio undergoes rigorous legal verification and government charting before being listed."
  },

  services: [
    {
      id: 1,
      title: "Property Sales & Acquisition",
      icon: faMapMarkedAlt,
      desc: "Providing verified residential and commercial land in fast-growing locations across Oyo and Ogun State."
    },
    {
      id: 2,
      title: "Real Estate Consultancy",
      icon: faChartLine,
      desc: "Professional guidance on market trends, land charting, and identifying high-yield investment zones."
    },
    {
      id: 3,
      title: "Documentation Services",
      icon: faFileContract,
      desc: "Assisting clients with processing C of O, Governor's Consent, and Deed of Assignment filings."
    },
    {
      id: 4,
      title: "Property Management",
      icon: faBuilding,
      desc: "Complete oversight of your real estate assets to ensure maximum appreciation and maintenance."
    },
    {
      id: 5,
      title: "Investment Partnerships",
      icon: faHandshake,
      desc: "Collaborative real estate investment opportunities for long-term capital growth and passive income."
    }
  ],

  listings: [
    {
      id: 1,
      name: "The Eden Ilaju",
      type: "300sqm & 500sqm Plots",
      price: "From ₦1,200,000",
      features: ["Global C of O", "Gated Fence", "Fast-developing Area"],
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80"
    },
    {
      id: 2,
      name: "Ologuneru Phase 2",
      type: "Investment Acreage",
      price: "₦5,500,000 / Acre",
      features: ["Registered Survey", "Dry Land", "Instant Allocation"],
      image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&q=80"
    },
    {
      id: 3,
      name: "Abeokuta Gateway Plots",
      type: "Commercial Land",
      price: "₦2,000,000",
      features: ["Proximity to City Centre", "Power Supply", "Government Charted"],
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80"
    },
    {
      id: 4,
      name: "Ijaiye Green Estate",
      type: "Residential Plots",
      price: "₦850,000",
      features: ["Good Access Road", "Drainage System", "Security Post"],
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
    }
  ],

  testimonials: [
    {
      id: 1,
      name: "Segun Arinze",
      role: "Diaspora Investor",
      text: "Buying land from abroad was a major fear for me until I met Edenfields. Their documentation process is transparent and very professional.",
      rating: 5
    },
    {
      id: 2,
      name: "Oluwatobi A.",
      role: "Business Owner",
      text: "The appreciation rate on the Ilaju plots I bought last year is incredible. Truly a smart team to work with for real estate growth.",
      rating: 5
    },
    {
      id: 3,
      name: "Mrs. Adeyemi",
      role: "Retiree",
      text: "I appreciated the site tour and the patience of their agents. They explained the survey and title details so clearly.",
      rating: 5
    },
    {
      id: 4,
      name: "Ibrahim Lawal",
      role: "First-time Buyer",
      text: "Verified land with zero stress. I got my allocation immediately after payment. Highly recommended for anyone in Ibadan.",
      rating: 5
    }
  ],

  contact: {
    phone: "+234 905 046 3859",
    email: "edenfieldsrealtyltd@gmail.com",
    address: "(NBS) Federal Secretariat, Ikolaba, Ibadan, Nigeria",
    whatsappLink: "https://wa.me/2349050463859",
    socials: {
      instagram: "https://instagram.com",
      facebook: "https://facebook.com"
    },
    footerDescription: "Edenfields Realty Ltd: Providing smart, secure, and verified land investment solutions to help you build generational wealth."
  }
};

export const stats = [
  { icon: faShieldAlt, value: "100%", label: "Verified Titles" },
  { icon: faUserCheck, value: "500+", label: "Happy Clients" },
  { icon: faMapMarkedAlt, value: "50+", label: "Properties Listed" },
  { icon: faGem, value: "10+", label: "Years Experience" }
];

export default EDENFIELDS_REALTY_DATA;