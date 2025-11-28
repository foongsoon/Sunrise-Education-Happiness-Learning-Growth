import React from 'react';
import { Phone, MapPin, Mail, MessageCircle, Facebook } from 'lucide-react';
import { KLANG_CAMPUS, RAWANG_CAMPUS } from '../constants';
import { CampusInfo } from '../types';

const CampusCard: React.FC<{ info: CampusInfo }> = ({ info }) => (
  <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-slate-700">
    <div className="bg-primary p-4">
      <h2 className="text-xl font-bold text-white text-center">{info.name}</h2>
    </div>
    <div className="p-6 space-y-6">
      {info.contacts.map((contact, idx) => (
        <div key={idx} className="space-y-3 pb-4 border-b border-gray-100 dark:border-slate-700 last:border-0">
          {contact.address && (
            <div className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
              <p className="text-sm">{contact.address}</p>
            </div>
          )}
          
          <div className="flex flex-col gap-2">
            {contact.phone && (
               <div className="flex items-center gap-3">
                 <Phone className="w-4 h-4 text-gray-400" />
                 <a href={`tel:${contact.phone}`} className="hover:text-primary transition-colors dark:text-white">{contact.phone}</a>
               </div>
            )}
            
            {contact.whatsapp && (
              <a 
                href={`https://wa.me/${contact.whatsapp.replace(/\D/g,'')}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors w-fit text-sm font-medium"
              >
                <MessageCircle className="w-4 h-4" />
                Whatsapp {contact.whatsappName}
              </a>
            )}

            {contact.facebook && (
               <a 
                 href={contact.facebook} 
                 target="_blank" 
                 rel="noreferrer"
                 className="flex items-center gap-2 text-blue-600 hover:underline text-sm"
               >
                 <Facebook className="w-4 h-4" />
                 Like us on Facebook
               </a>
            )}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Contacts: React.FC = () => {
  return (
    <div className="space-y-10">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Get in Touch</h1>
        <p className="text-gray-600 dark:text-gray-300">We are here to answer your questions and welcome you to our campuses.</p>
        
        <div className="mt-6 inline-flex flex-col items-center gap-2 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm">
           <div className="flex items-center gap-2 text-xl font-bold text-primary">
              <Phone className="w-6 h-6" /> +6 012-425 1556
           </div>
           <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
              <Mail className="w-5 h-5" /> LOVE@sun.edu.my
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <CampusCard info={KLANG_CAMPUS} />
        <CampusCard info={RAWANG_CAMPUS} />
      </div>

      <div className="w-full h-64 bg-gray-200 dark:bg-slate-700 rounded-xl flex items-center justify-center text-gray-400">
        Map Placeholder (Google Maps Integration Recommended)
      </div>
    </div>
  );
};

export default Contacts;
