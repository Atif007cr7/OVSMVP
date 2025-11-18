import type { Destination, NewsArticle, Stat, FAQ, Review } from './types';
import { ForbesLogo, FastCompanyLogo, WashingtonPostLogo, TechCrunchLogo } from './components/Logos';

export const POPULAR_DESTINATIONS: Destination[] = [
  { name: 'United Arab Emirates', visas: '53K+ Visas on Time', delivery: 'Get on 21 Nov, 01:33 AM', image: 'https://picsum.photos/seed/uae/400/500' },
  { name: 'Thailand', visas: '32K+ Visas on Time', delivery: 'Get on 18 Nov, 02:18 PM', image: 'https://picsum.photos/seed/thailand/400/500' },
  { name: 'Switzerland', visas: '30K+ Visas on Time', delivery: 'Get by 17 Dec, 12:00 AM', image: 'https://picsum.photos/seed/switzerland/400/500' },
  { name: 'Vietnam', visas: '27K+ Visas on Time', delivery: 'Get on 21 Nov, 02:12 PM', image: 'https://picsum.photos/seed/vietnam/400/500' },
  { name: 'Malaysia', visas: '25K+ Visas on Time', delivery: 'Get on 20 Nov, 10:00 AM', image: 'https://picsum.photos/seed/malaysia/400/500' },
  { name: 'Egypt', visas: '22K+ Visas on Time', delivery: 'Get in 2 days', image: 'https://picsum.photos/seed/egypt/400/500' },
  { name: 'Japan', visas: '18K+ Visas on Time', delivery: 'Get in 16 days', image: 'https://picsum.photos/seed/japan/400/500' },
  { name: 'Türkiye', visas: '15K+ Visas on Time', delivery: 'Get in 3 hours', image: 'https://picsum.photos/seed/turkey/400/500' },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  { source: 'Forbes', title: 'How Governments Can Streamline Visas', logo: ForbesLogo },
  { source: 'Fast Company', title: 'The 10 most innovative travel companies of 2022', logo: FastCompanyLogo },
  { source: 'The Washington Post', title: 'Gamechangers: OVS as Winner in Technology sector', logo: WashingtonPostLogo },
  { source: 'TechCrunch', title: 'OVS raises $4.25M to make visas faster and easier', logo: TechCrunchLogo },
];

export const STATS: Stat[] = [
  { value: '99.2%', title: 'Visas on time', description: 'Never miss your trip. Visas on OVS come 2x faster' },
  { value: '5L+', title: 'Visas Processed', description: 'In just over a year, we are India\'s second largest visa processing platform.', highlight: true },
  { value: '4.91★', title: 'Rating', description: 'Across Trustpilot, app stores, and expert reviews, we\'ve scored highest-in-class reviews' },
];

export const FOOTER_LINKS = {
  Company: ['Careers', 'Blog', 'Newsroom', 'Contact', 'Inwards Out'],
  Products: ['OVSX', 'For Travel Agents', 'Security', 'Transparency', 'Visa Pre Approval'],
  Tools: ['Visa Photo Creator', 'Visa Requirements Checker', 'Schengen Cover Letter', 'Visa Eligibility Quiz', 'Visa Glossary'],
  Offices: ['7 Khullar Farms, Mandi Rd, Mehrauli, New Delhi, Delhi 110030', '447 Broadway STE 851, New York, NY, 10013'],
};

export const FAQS: FAQ[] = [
    { question: 'General Information', answer: 'OVS provides a streamlined process for obtaining visas. We handle the paperwork and communication, so you can focus on your travel plans. Our platform is designed for speed and reliability.' },
    { question: 'Eligibility & Requirements', answer: 'Requirements vary by country. Generally, you will need a valid passport, photos, and proof of travel. Our requirement checker tool can give you specific details for your destination.' },
    { question: 'Application Process', answer: 'The application process is simple: 1. Fill out our online form. 2. Upload the required documents. 3. Pay the fee. We take care of the rest and keep you updated on the status.' },
    { question: 'Status Tracking', answer: 'You can track the status of your application in real-time through your OVS dashboard. We provide updates at every stage, from submission to approval.' },
];

export const REVIEWS: Review[] = [
    { name: 'Anika Sundaram', initials: 'AS', location: 'Deoghar, Jharkhand', group: 'Group', rating: 5, date: '21 Jan, 2025', title: 'Easy Visa Application Process', content: "The whole thing was pretty smooth. Didn't have to jump through many hoops. Just had to fill some forms, pay up and boom, visa done. Liked how everything was laid out and even got some helpful prompts.", type: 'OCCASIONAL TRAVELLER', express: true },
    { name: 'Ira Shah', initials: 'IS', location: 'Puri, Odisha', group: 'Group', rating: 5, date: '19 Jan, 2025', title: 'Smooth Ethiopian Visa Process', content: 'Applying for an Ethiopian visa was pretty smooth with OVS. Loved the detailed country page with all the info and FAQs. The team was knowledgeable and got back to my queries pretty quickly. Recommended.', type: 'OCCASIONAL TRAVELLER' },
];

export const REJECTION_REASONS_DATA = [
    { id: 'expired', title: 'Expired Passport', description: 'Applying with a passport that has expired or expires within 6 months of travel.' },
    { id: 'funds', title: 'Insufficient Funds', description: 'Failing to demonstrate enough financial resources to support your stay.' },
    { id: 'record', title: 'Criminal Record', description: 'Having a criminal history that disqualifies you from obtaining a visa.' },
    { id: 'violations', title: 'Previous Visa Violations', description: 'Having overstayed or violated the terms of a previous visa.' },
];