import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { POPULAR_DESTINATIONS, NEWS_ARTICLES, STATS } from '../constants';
import type { Destination, NewsArticle, Stat } from '../types';

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

const DestinationCard: React.FC<{ dest: Destination; index: number }> = ({ dest, index }) => (
    <Link to={`/visa/${dest.name}`} className="group block animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
        <div className="rounded-2xl overflow-hidden shadow-lg bg-brand-gray transform transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-accent/20">
            <div className="relative h-64">
                <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src={dest.image} alt={dest.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute top-4 left-4 bg-brand-accent/80 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full">{dest.visas}</div>
            </div>
            <div className="p-5">
                <h3 className="text-xl font-bold text-brand-white group-hover:text-brand-accent transition-colors duration-300">{dest.name}</h3>
                <p className="text-brand-light-gray text-sm mt-1">{dest.delivery}</p>
            </div>
        </div>
    </Link>
);


const StatCard: React.FC<{ stat: Stat, index: number }> = ({ stat, index }) => (
    <div 
        className={`p-8 rounded-2xl animate-fade-in-up ${stat.highlight ? 'bg-brand-gray' : 'bg-transparent'} transition-all duration-300 hover:bg-brand-gray/50`}
        style={{ animationDelay: `${index * 150}ms` }}>
        <h2 className="text-4xl md:text-5xl font-bold text-brand-white mb-4">{stat.value}</h2>
        <h3 className="text-lg font-semibold text-brand-white mb-2">{stat.title}</h3>
        <p className="text-brand-light-gray">{stat.description}</p>
    </div>
);


const NewsCard: React.FC<{ article: NewsArticle, index: number }> = ({ article, index }) => (
    <div className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
        <article.logo className="h-8 text-brand-light-gray mb-4" />
        <p className="text-brand-white font-medium">{article.title}</p>
    </div>
);

const HomePage: React.FC = () => {
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [debouncedQuery, setDebouncedQuery] = useState('');

    useEffect(() => {
        const handler = setTimeout(() => {
          setDebouncedQuery(searchQuery);
        }, 300);
    
        return () => {
          clearTimeout(handler);
        };
      }, [searchQuery]);

    const filteredDestinations = POPULAR_DESTINATIONS.filter(dest =>
        dest.name.toLowerCase().includes(debouncedQuery.toLowerCase())
    );

    return (
        <div className="space-y-24 md:space-y-32 pb-24">
            {/* Hero Section */}
            <section className="bg-brand-accent/90 text-center py-20 md:py-32">
                <div className="container mx-auto px-4">
                    <h1 className="text-5xl md:text-7xl font-extrabold text-white animate-fade-in-up">Get Your Visa on Time</h1>
                    <div className="mt-8 max-w-xl mx-auto relative animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <SearchIcon />
                            </div>
                            <input
                                type="text"
                                placeholder="Search for a destination..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onFocus={() => setIsSearchFocused(true)}
                                onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                                className="w-full pl-12 pr-4 py-4 text-lg bg-brand-white text-brand-dark rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-white/50 transition-all duration-300"
                            />
                        </div>
                        {isSearchFocused && (
                            <div className="absolute top-full mt-2 w-full bg-brand-white text-brand-dark rounded-xl shadow-lg overflow-hidden z-10 animate-fade-in-up" style={{ animationDuration: '0.3s' }}>
                                <div className="p-4 border-b border-gray-200">
                                    <h4 className="font-bold">{searchQuery ? 'Search Results' : 'Most Popular Destinations'}</h4>
                                </div>
                                <ul className="py-2">
                                    {filteredDestinations.length > 0 ? (
                                        filteredDestinations.slice(0, 5).map(dest => (
                                            <li key={dest.name}>
                                                <Link 
                                                    to={`/visa/${dest.name}`} 
                                                    className="block w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center space-x-3"
                                                >
                                                    <img src={dest.image} alt={dest.name} className="w-10 h-10 object-cover rounded-md"/>
                                                    <div>
                                                        <p className="font-semibold">{dest.name}</p>
                                                        <p className="text-sm text-gray-500">{dest.delivery}</p>
                                                    </div>
                                                </Link>
                                            </li>
                                        ))
                                    ) : (
                                        <li className="px-4 py-3 text-gray-500">No destinations found.</li>
                                    )}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Destinations Grid */}
            <section className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {POPULAR_DESTINATIONS.map((dest, index) => (
                        <DestinationCard key={dest.name} dest={dest} index={index} />
                    ))}
                </div>
            </section>
            
            {/* Stats Section */}
            <section className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in-up">Visas On Time</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                    {STATS.map((stat, index) => (
                        <StatCard key={stat.title} stat={stat} index={index}/>
                    ))}
                </div>
            </section>

            {/* In The News Section */}
            <section className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in-up">OVS In The News</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                    {NEWS_ARTICLES.map((article, index) => (
                        <NewsCard key={article.source} article={article} index={index}/>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default HomePage;