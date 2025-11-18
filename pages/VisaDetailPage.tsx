import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { FAQS, REVIEWS, REJECTION_REASONS_DATA } from '../constants';
import type { FAQ, Review } from '../types';

const data = [
  { name: 'Mon', hours: 22 },
  { name: 'Tue', hours: 24 },
  { name: 'Wed', hours: 21 },
  { name: 'Thu', hours: 25 },
  { name: 'Fri', hours: 23 },
  { name: 'Sat', hours: 26 },
  { name: 'Sun', hours: 24 },
];

const DocumentTextIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
);
const ExclamationCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);
const CurrencyDollarIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01M12 6v-1h4v1h-4zm-2 9.01V20v-1.01M12 18v-1.01M14 16.99V16m-4 1v.01M10 16v.01" /></svg>
);
const ShieldExclamationIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
);
const ClockIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);

const REJECTION_ICONS: { [key: string]: React.FC<React.SVGProps<SVGSVGElement>> } = {
    expired: ExclamationCircleIcon,
    funds: CurrencyDollarIcon,
    record: ShieldExclamationIcon,
    violations: ClockIcon,
};


const FaqItem: React.FC<{ faq: FAQ, index: number }> = ({ faq, index }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-gray-700 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
            <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center py-5 text-left">
                <span className="text-lg font-medium text-brand-white">{faq.question}</span>
                <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-45' : 'rotate-0'}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                </span>
            </button>
            {isOpen && <div className="pb-5 pr-10 text-brand-light-gray">{faq.answer}</div>}
        </div>
    );
}

const ReviewCard: React.FC<{ review: Review, index: number }> = ({ review, index }) => (
    <div className="bg-brand-gray p-6 rounded-2xl animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
        <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-brand-accent flex items-center justify-center text-white font-bold text-xl">{review.initials}</div>
                <div>
                    <p className="font-semibold text-brand-white">{review.name}</p>
                    <p className="text-sm text-brand-light-gray">{review.location} &bull; {review.group}</p>
                </div>
            </div>
            <div className="flex items-center space-x-1 text-yellow-400">
                <span>{review.rating}</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
            </div>
        </div>
        <div className="mt-4">
            <p className="text-sm text-brand-light-gray uppercase tracking-wider">{review.type}</p>
            <h4 className="font-bold text-brand-white mt-2">{review.title}</h4>
            <p className="text-brand-light-gray mt-1 text-sm">{review.content}</p>
        </div>
    </div>
);

const VisaDetailPage: React.FC = () => {
    const { country } = useParams<{ country: string }>();

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-16">
                    {/* Hero */}
                    <section className="relative rounded-2xl overflow-hidden h-80 flex items-center justify-center text-center p-8 animate-fade-in-up">
                        <img src={`https://picsum.photos/seed/${country}/1200/400`} alt={`${country} visa`} className="absolute inset-0 w-full h-full object-cover"/>
                        <div className="absolute inset-0 bg-black/60"></div>
                        <div className="relative z-10">
                            <h1 className="text-4xl md:text-5xl font-extrabold text-white">{country} Visa for Indian Citizens</h1>
                            <p className="mt-4 text-lg text-white bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full inline-block">Visa guaranteed in 23 hours</p>
                            <Link to={`/apply/${country}`}>
                                <button className="mt-6 bg-brand-accent text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-opacity-80 transition-all duration-300 transform hover:scale-105">
                                    Check Required Documents
                                </button>
                            </Link>
                        </div>
                    </section>
                    
                    {/* Loved and Trusted by */}
                    <section className="animate-slide-in">
                         <div className="bg-brand-gray p-6 rounded-2xl text-center">
                            <div className="text-4xl font-bold text-white mb-2">4.7 ★</div>
                            <p className="text-brand-light-gray">Loved and Trusted by 1.25L Indians</p>
                            <p className="text-sm text-gray-500 mt-1">Rated 5 stars by moms, newlyweds, and last-minute planners</p>
                         </div>
                    </section>
                    
                    {/* Visa Info */}
                    <section className="animate-slide-in" style={{ animationDelay: '100ms' }}>
                        <h2 className="text-3xl font-bold mb-6">{country} Visa Information</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
                            <div className="p-4 bg-brand-gray rounded-lg"><p className="text-sm text-brand-light-gray">Visa Type</p><p className="font-bold text-white">E-Visa</p></div>
                            <div className="p-4 bg-brand-gray rounded-lg"><p className="text-sm text-brand-light-gray">Length of Stay</p><p className="font-bold text-white">30 days</p></div>
                            <div className="p-4 bg-brand-gray rounded-lg"><p className="text-sm text-brand-light-gray">Validity</p><p className="font-bold text-white">30 days</p></div>
                            <div className="p-4 bg-brand-gray rounded-lg"><p className="text-sm text-brand-light-gray">Entry</p><p className="font-bold text-white">Single</p></div>
                            <div className="p-4 bg-brand-gray rounded-lg"><p className="text-sm text-brand-light-gray">Method</p><p className="font-bold text-white">Paperless</p></div>
                        </div>
                    </section>

                     {/* Get a Guaranteed Visa on */}
                     <section className="animate-slide-in" style={{ animationDelay: '200ms' }}>
                        <h2 className="text-3xl font-bold mb-6">Get a Guaranteed Visa on</h2>
                        <div className="bg-brand-gray p-6 rounded-2xl border-l-4 border-brand-accent">
                            <p className="text-sm text-brand-light-gray">in 1 day</p>
                            <p className="text-xl font-bold text-white mt-1">19 Nov 2025 at 01:43 PM</p>
                            <a href="#" className="text-sm text-brand-accent mt-2 inline-block hover:underline">View Timeline v</a>
                        </div>
                    </section>
                    
                    {/* Visa Requirements */}
                    <section className="animate-slide-in" style={{ animationDelay: '300ms' }}>
                        <h2 className="text-3xl font-bold mb-6">{country} Visa Requirements</h2>
                        <div className="bg-brand-gray p-6 rounded-2xl">
                             <div className="flex items-center space-x-4 p-4 border border-brand-accent/30 rounded-lg">
                                <DocumentTextIcon className="w-8 h-8 text-brand-accent flex-shrink-0"/>
                                <span className="text-lg font-semibold text-white">Passport</span>
                             </div>
                        </div>
                    </section>
                    
                    {/* Partners We Work With */}
                    <section className="animate-slide-in" style={{ animationDelay: '400ms' }}>
                        <h2 className="text-3xl font-bold mb-6">Partners We Work With</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {['IATA', 'ICS', 'Ethiopian Airlines'].map(partner => (
                                <div key={partner} className="p-6 bg-brand-gray rounded-2xl flex items-center justify-center">
                                    <p className="text-brand-light-gray font-semibold text-lg">{partner}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                    
                    {/* Process Steps */}
                    <section className="animate-slide-in" style={{animationDelay: '500ms'}}>
                        <h2 className="text-3xl font-bold mb-8">How {country} Visa Process Works</h2>
                        <div className="relative space-y-12">
                             <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-gray-700"></div>
                             {['Apply on OVS', 'Your Documents Are Verified', 'Your Visa Gets Processed'].map((step, index) => (
                                 <div key={step} className="pl-12 relative animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                                     <div className="absolute left-0 top-0 flex items-center justify-center w-8 h-8 rounded-full bg-brand-accent text-white font-bold">{index + 1}</div>
                                     <p className="text-sm text-brand-accent font-semibold">Step {index + 1}</p>
                                     <h3 className="text-xl font-bold text-white mt-1">{step}</h3>
                                     <p className="text-brand-light-gray mt-2">Submit your documents on OVS — only pay government fee. OVS verifies your documents and submits to Immigration.</p>
                                 </div>
                             ))}
                        </div>
                    </section>
                    
                     {/* Want to know if your Visa will be approved? */}
                    <section className="animate-slide-in" style={{ animationDelay: '600ms' }}>
                        <h2 className="text-3xl font-bold mb-6">Want to know if your Visa will be approved?</h2>
                        <div className="bg-brand-gray p-8 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-8">
                            <div>
                                <h3 className="text-xl font-bold text-white">Learn Your Chances of Approval</h3>
                                <p className="text-brand-light-gray mt-1">Answer 6 questions to know your chances</p>
                                <a href="#" className="text-brand-accent font-semibold mt-4 inline-block hover:underline">Evaluate my chances →</a>
                            </div>
                            <div className="text-center flex-shrink-0">
                                <div className="relative w-24 h-24">
                                    <svg className="w-full h-full" viewBox="0 0 36 36"><path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#374151" strokeWidth="2"></path><path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#4f46e5" strokeWidth="2" strokeDasharray="100, 100"></path></svg>
                                    <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-2xl">100%</div>
                                </div>
                                <p className="text-sm text-brand-light-gray mt-2">Takes 5 seconds</p>
                            </div>
                        </div>
                    </section>

                    {/* Statistics */}
                    <section className="animate-slide-in" style={{animationDelay: '700ms'}}>
                         <h2 className="text-3xl font-bold mb-6">Statistics on {country} Visa</h2>
                         <div className="bg-brand-gray p-6 rounded-2xl">
                             <p className="font-semibold text-white">VISA PROCESSING TIME</p>
                             <div className="h-64 mt-4">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#4B5563" />
                                        <XAxis dataKey="name" stroke="#A0A0A0" />
                                        <YAxis unit="hr" stroke="#A0A0A0"/>
                                        <Tooltip contentStyle={{ backgroundColor: '#1c1c1c', border: '1px solid #4B5563' }} />
                                        <Line type="monotone" dataKey="hours" stroke="#4f46e5" strokeWidth={2} activeDot={{ r: 8 }} />
                                    </LineChart>
                                </ResponsiveContainer>
                             </div>
                         </div>
                    </section>

                    {/* Rejection Reasons */}
                    <section className="animate-slide-in" style={{animationDelay: '800ms'}}>
                        <h2 className="text-3xl font-bold mb-6">{country} Visa Rejection Reasons</h2>
                        <div className="space-y-6">
                            {REJECTION_REASONS_DATA.map((reason, index) => {
                                const Icon = REJECTION_ICONS[reason.id];
                                return (
                                    <div key={reason.id} className="flex items-start space-x-4 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                                        <Icon className="w-8 h-8 text-brand-light-gray flex-shrink-0 mt-1" />
                                        <div>
                                            <h4 className="font-semibold text-white">{reason.title}</h4>
                                            <p className="text-brand-light-gray text-sm">{reason.description}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                    
                    {/* FAQ */}
                    <section className="animate-slide-in" style={{animationDelay: '900ms'}}>
                        <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
                        <div>{FAQS.map((faq, index) => <FaqItem key={faq.question} faq={faq} index={index}/>)}</div>
                    </section>
                    
                    {/* Reviews */}
                    <section className="animate-slide-in" style={{animationDelay: '1000ms'}}>
                        <h2 className="text-3xl font-bold mb-6">Reviews</h2>
                        <div className="space-y-6">
                            {REVIEWS.map((review, index) => <ReviewCard key={review.name} review={review} index={index}/>)}
                        </div>
                    </section>
                    
                    {/* Nearby Countries */}
                    <section className="animate-slide-in" style={{animationDelay: '1100ms'}}>
                         <h2 className="text-3xl font-bold mb-6">Nearby countries to {country}</h2>
                         <div className="rounded-2xl overflow-hidden shadow-lg">
                             <img src="https://i.imgur.com/gKzLKfA.png" alt="Map of nearby countries" className="w-full h-auto object-cover"/>
                         </div>
                     </section>
                     
                    {/* How We Reviewed This Page */}
                    <section className="animate-slide-in" style={{animationDelay: '1200ms'}}>
                        <h2 className="text-3xl font-bold mb-6">How We Reviewed This Page</h2>
                        <div className="space-y-4 text-brand-light-gray">
                            <p>OVS has strict sourcing guidelines and relies on official government websites. We avoid using tertiary references. You can learn more about how we ensure our content is accurate and current by reading our <a href="#" className="text-brand-accent hover:underline">editorial policy</a>.</p>
                            <ul className="list-disc pl-5 space-y-2 text-brand-accent">
                                <li><a href="#" className="hover:underline">Visit {country} official government services</a></li>
                                <li><a href="#" className="hover:underline">Visit Ethiopia. (Web). https://visitethiopia.travel/</a></li>
                            </ul>
                        </div>
                     </section>
                </div>

                {/* Sticky Sidebar */}
                <aside className="lg:sticky top-24 h-fit">
                    <div className="bg-brand-gray p-6 rounded-2xl shadow-lg animate-fade-in-up" style={{animationDelay: '500ms'}}>
                        <h3 className="text-2xl font-bold text-white">Get Your Visa in 24 hours</h3>
                        <p className="text-brand-light-gray mt-2 mb-6">What's included? <span className="text-white font-bold cursor-pointer">v</span></p>
                        <Link to={`/apply/${country}`}>
                           <button className="w-full bg-brand-accent text-white font-bold py-3 rounded-lg text-lg hover:bg-opacity-80 transition-all duration-300 transform hover:scale-105">
                                Start Application
                            </button>
                        </Link>
                        <div className="mt-6 flex items-center justify-between p-4 bg-brand-dark rounded-lg">
                            <div>
                                <h4 className="font-bold text-white">OVSProtect</h4>
                                <p className="text-sm text-brand-light-gray">If Visa Delayed — No OVS Fee</p>
                                <p className="text-sm text-brand-light-gray">If Rejected — 100% Refund</p>
                            </div>
                            <span className="text-green-400 font-bold">Free</span>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default VisaDetailPage;