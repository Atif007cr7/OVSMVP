
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

const ApplicationPage: React.FC = () => {
    const { country } = useParams<{ country: string }>();
    const [photo, setPhoto] = useState<File | null>(null);
    const [passport, setPassport] = useState<File | null>(null);

    return (
        <div className="min-h-screen bg-brand-dark flex items-center justify-center p-4">
            <div className="max-w-4xl w-full mx-auto animate-fade-in-up">
                <div className="text-center mb-8">
                    <p className="text-brand-light-gray">6 Dec, 5:05 PM</p>
                    <h1 className="text-4xl font-bold text-white mt-2">Application for {country}</h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Sidebar */}
                    <div className="md:col-span-1">
                        <div className="bg-brand-gray p-4 rounded-lg">
                            <div className="flex items-center space-x-3 p-3 bg-brand-accent/20 rounded-lg">
                                <div className="w-10 h-10 bg-brand-accent text-white rounded-full flex items-center justify-center font-bold">TR</div>
                                <div>
                                    <p className="font-semibold text-white">Traveler 1</p>
                                    <p className="text-sm text-brand-light-gray">0/2 Docs uploaded</p>
                                </div>
                            </div>
                            <button className="w-full mt-4 bg-brand-dark hover:bg-brand-dark/80 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                                + Add Travelers
                            </button>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="md:col-span-2">
                        <div className="bg-brand-gray p-6 rounded-2xl shadow-lg">
                            <div className="text-center mb-6">
                                <p className="text-xs text-brand-light-gray">Valid from Jan 2 2026 -> Valid till Mar 3 2026</p>
                                <div className="flex items-center justify-center space-x-3 mt-2">
                                    <img src="https://flagcdn.com/ae.svg" className="w-8 h-6 object-cover rounded-sm" alt="UAE Flag"/>
                                    <h2 className="text-2xl font-bold text-white">{country}</h2>
                                </div>
                            </div>

                            <div className="border-y border-dashed border-gray-600 my-6 py-6 px-4">
                                <div className="flex items-center space-x-6">
                                    <div className="flex-shrink-0 w-24 h-24 bg-brand-dark rounded-full flex items-center justify-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                    </div>
                                    <div className="flex-grow text-sm space-y-2 text-brand-light-gray">
                                        <p>ENTRY: SINGLE</p>
                                        <p>VISA TYPE: EVISA</p>
                                        <p>LENGTH OF STAY: 30 DAYS</p>
                                        <p>VALIDITY: 60 DAYS</p>
                                    </div>
                                </div>
                                <div className="mt-6 flex items-center space-x-6">
                                    <div className="flex-shrink-0 w-24 h-24 bg-brand-dark rounded-md flex items-center justify-center">
                                         <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.707 4.293l1.414-1.414a2 2 0 012.828 0l1.414 1.414M4 11h16M4 16h16" /></svg>
                                    </div>
                                     <div className="flex-grow text-sm space-y-2 text-brand-light-gray">
                                        <p>FIRST NAME</p>
                                        <p>LAST NAME</p>
                                        <p>PASSPORT NO</p>
                                        <p>DATE OF EXPIRY</p>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <label className="w-full text-center cursor-pointer bg-brand-dark hover:bg-brand-dark/80 text-white font-semibold py-3 px-4 rounded-lg transition-colors">
                                    Upload Photo
                                    <input type="file" className="hidden" onChange={e => e.target.files && setPhoto(e.target.files[0])} />
                                </label>
                                 <label className="w-full text-center cursor-pointer bg-brand-dark hover:bg-brand-dark/80 text-white font-semibold py-3 px-4 rounded-lg transition-colors">
                                    Upload Passport
                                    <input type="file" className="hidden" onChange={e => e.target.files && setPassport(e.target.files[0])} />
                                </label>
                            </div>

                            <button className="w-full mt-6 bg-brand-accent hover:bg-brand-accent/80 text-white font-bold py-3 px-4 rounded-lg transition-colors">
                                Submit
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ApplicationPage;
