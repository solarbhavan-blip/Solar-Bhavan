import React from 'react';
import { MessageCircle } from 'lucide-react';
import type { SiteSettings } from '../types';

interface WhatsAppFloatProps {
  settings: SiteSettings;
}

export const WhatsAppFloat: React.FC<WhatsAppFloatProps> = ({ settings }) => {
  const digits = (settings.whatsappNumber || settings.phonePrimary || '9288221100').replace(/\D/g, '');
  const fullNumber = digits.startsWith('91') ? digits : `91${digits}`;
  const prefilled = encodeURIComponent(
    'Hello, I am interested in exploring a business or investment opportunity at Solar Bhavan.',
  );
  const href = `https://wa.me/${fullNumber}?text=${prefilled}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Solar Bhavan on WhatsApp"
      title={
        settings.whatsappConfirmed
          ? `WhatsApp ${settings.whatsappNumber}`
          : `WhatsApp ${settings.whatsappNumber} (subject to confirmation)`
      }
      className="fixed bottom-5 right-5 z-30 w-12 h-12 rounded-full bg-[#113224] text-[#FAF9F6] border border-[#B8943F]/70 shadow-lg flex items-center justify-center hover:bg-[#184532] hover:scale-105 transition-all no-print"
    >
      <MessageCircle className="w-5 h-5" />
    </a>
  );
};
