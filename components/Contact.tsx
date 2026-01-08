import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { SECTION_IDS } from '../constants';

export const Contact: React.FC = () => {
  return (
    <section id={SECTION_IDS.CONTACT} className="py-24 bg-gray-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Get In Touch</h2>
            <p className="text-gray-400">We'd love to hear from you. Here's how you can reach us.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
            <a href="mailto:orx.digitals@gmail.com" className="bg-black border border-gray-800 p-8 rounded-2xl text-center hover:border-orx-blue1 transition-colors group block">
                <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-orx-blue1 transition-colors">
                    <Mail className="text-white" size={20} />
                </div>
                <h3 className="text-white font-bold mb-2">Email Us</h3>
                <p className="text-gray-400 text-sm">orx.digitals@gmail.com</p>
            </a>

            <div className="bg-black border border-gray-800 p-8 rounded-2xl text-center hover:border-orx-blue1 transition-colors group">
                <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-orx-blue1 transition-colors">
                    <Phone className="text-white" size={20} />
                </div>
                <h3 className="text-white font-bold mb-2">Call Us</h3>
                <p className="text-gray-400 text-sm">+91 7013092021</p>
                <p className="text-gray-400 text-sm">Mon-Fri, 9am - 6pm EST</p>
            </div>

             <div className="bg-black border border-gray-800 p-8 rounded-2xl text-center hover:border-orx-blue1 transition-colors group">
                <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-orx-blue1 transition-colors">
                    <MapPin className="text-white" size={20} />
                </div>
                <h3 className="text-white font-bold mb-2">Visit Us</h3>
                <p className="text-gray-400 text-sm">Tirumala Manas, 5nd floor, obove DCB Bank, opp Himalaya Book World, Near S.R.Nagar community hall, SR Nagar, Hyderabad, Telangana 500038</p>
            </div>
        </div>

        {/* Map Placeholder */}
        <div className="w-full h-80 bg-gray-900 rounded-3xl overflow-hidden border border-gray-800 relative group">
            <div className="absolute inset-0 flex items-center justify-center">
                 <p className="text-gray-500 font-medium">Google Maps Embed Placeholder</p>
            </div>
            {/* Using an iframe with grayscale filter for aesthetic */}
            <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.5!2d78.4450573!3d17.4422033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb90c46e0de935%3A0xa1fd2d1b7f91f7f1!2s360digrii!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                className="w-full h-full opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700"
                loading="lazy"
                title="Office Location"
            ></iframe>
        </div>
      </div>
    </section>
  );
};