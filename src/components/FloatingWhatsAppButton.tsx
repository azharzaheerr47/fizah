import React from 'react';
import { STORE_CONFIG } from '../config/store';
import type { WebsiteSettingsRecord } from '../types/shop';
import {
  buildGeneralWhatsAppMessage,
  buildWhatsAppUrl,
} from '../utils/shopLogic';
import { WhatsAppIcon } from './SocialIcons';

interface FloatingWhatsAppButtonProps {
  settings?: WebsiteSettingsRecord | null;
}

export const FloatingWhatsAppButton: React.FC<FloatingWhatsAppButtonProps> = ({
  settings,
}) => {
  const waNumber =
    settings?.whatsappBusinessNumber || STORE_CONFIG.whatsappBusinessNumber;
  const generalMessage = buildGeneralWhatsAppMessage(
    settings?.whatsappDefaultMessage
  );
  const href = buildWhatsAppUrl(waNumber, generalMessage);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with FIZAH.KNITS on WhatsApp"
      title="Chat on WhatsApp"
      data-testid="floating-whatsapp-button"
      className="group fixed bottom-4 right-4 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#128C7E] text-white shadow-lg ring-2 ring-[#FFF9F3] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#0F766A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76546A] motion-reduce:transition-none sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
    >
      <WhatsAppIcon className="h-6 w-6 transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none sm:h-7 sm:w-7" />
    </a>
  );
};
