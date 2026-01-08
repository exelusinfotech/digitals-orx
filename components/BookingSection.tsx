import React, { useState } from 'react';
import { Calendar, Clock, CheckCircle } from 'lucide-react';
import { SECTION_IDS, COLORS } from '../constants';
import { AppointmentData } from '../types';


export const BookingSection: React.FC = () => {
  const [formData, setFormData] = useState<AppointmentData>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    service: 'Social Media'
  });
  const [submitted, setSubmitted] = useState(false);



  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create email content
    const subject = encodeURIComponent('New Consultation Booking Request');
    const body = encodeURIComponent(`New consultation booking request:

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Preferred Date: ${formData.date}
Preferred Time: ${formData.time}
Service Interest: ${formData.service}

Please contact the client to confirm the appointment.`);

    // Open email client with pre-filled content
    const mailtoLink = `mailto:orx.digitals@gmail.com?subject=${subject}&body=${body}`;
    window.open(mailtoLink, '_blank');

    // Local Storage Logic (keep for backup)
    const existing = JSON.parse(localStorage.getItem('orx_appointments') || '[]');
    localStorage.setItem('orx_appointments', JSON.stringify([...existing, formData]));

    setSubmitted(true);
    setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', phone: '', date: '', time: '', service: 'Social Media' });
    }, 5000);
  };

  return (
    <section id={SECTION_IDS.BOOKING} className="py-24 bg-black relative">
       {/* Decorative */}
       <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gray-900 to-transparent"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
            
            {/* Left Copy */}
            <div>
                <h2 className="text-4xl font-bold text-white mb-6">
                    Ready to Scale? <br/>
                    <span className="text-orx-blue2">Book a Free Session.</span>
                </h2>
                <p className="text-gray-400 mb-8 text-lg">
                    Select a time that works for you. We will analyze your current digital presence and propose a growth roadmap tailored to your specific industry.
                </p>
                
                <div className="flex items-start space-x-4 mb-6">
                    <div className="p-3 bg-gray-800 rounded-full">
                        <Calendar className="text-orx-blue1" size={24} />
                    </div>
                    <div>
                        <h4 className="text-white font-bold">Flexible Scheduling</h4>
                        <p className="text-sm text-gray-500">Pick a slot that suits your calendar.</p>
                    </div>
                </div>

                 <div className="flex items-start space-x-4">
                    <div className="p-3 bg-gray-800 rounded-full">
                        <Clock className="text-orx-blue1" size={24} />
                    </div>
                    <div>
                        <h4 className="text-white font-bold">30 Minute Strategy Call</h4>
                        <p className="text-sm text-gray-500">No obligation. Just pure value.</p>
                    </div>
                </div>
            </div>

            {/* Form */}
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 p-8 rounded-3xl shadow-2xl">
                {submitted ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-20 animate-fade-in-up">
                        <CheckCircle className="text-green-500 w-20 h-20 mb-6" />
                        <h3 className="text-2xl font-bold text-white mb-2">Booking Confirmed!</h3>
                        <p className="text-gray-400">We have received your details and will contact you shortly.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                            <input 
                                required
                                type="text" 
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-orx-blue1 transition-colors"
                                placeholder="John Doe"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                                <input 
                                    required
                                    type="email" 
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-orx-blue1"
                                    placeholder="john@company.com"
                                />
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Phone</label>
                                <input 
                                    required
                                    type="tel" 
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-orx-blue1"
                                    placeholder="+1 (555) 000-0000"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                             <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Preferred Date</label>
                                <input 
                                    required
                                    type="date" 
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-orx-blue1"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Preferred Time</label>
                                <input 
                                    required
                                    type="time" 
                                    name="time"
                                    value={formData.time}
                                    onChange={handleChange}
                                    className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-orx-blue1"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Interest</label>
                            <select 
                                name="service"
                                value={formData.service}
                                onChange={handleChange}
                                className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-orx-blue1"
                            >
                                <option>Social Media Marketing</option>
                                <option>Google & Meta Ads</option>
                                <option>Influencer & PR Marketing</option>
                                <option>SEO</option>
                                <option>Brand Strategy</option>
                            </select>
                        </div>

                        <button 
                            type="submit"
                            className="w-full bg-orx-blue1 hover:bg-orx-blue2 text-white font-bold py-4 rounded-lg transition-colors shadow-lg shadow-orx-blue1/20 mt-4"
                        >
                            Confirm Booking
                        </button>
                    </form>
                )}
            </div>
        </div>
      </div>
    </section>
  );
};