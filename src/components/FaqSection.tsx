import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  CornerFlourish,
  LaceDividerBand,
  LaceSectionDecor,
} from './OrnateArtwork';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'deposit-payment',
    question: 'What are your deposit and payment terms?',
    answer:
      'A 30% reservation deposit secures your event date and complimentary private food tasting. Another 40% is settled 30 days prior to the celebration upon final menu lock-in, and the remaining 30% balance is due 7 days before your banquet. We accept bank transfer, check, credit card, and GCash/e-wallet payments.',
  },
  {
    id: 'food-safety',
    question: 'How do you ensure food safety, freshness, and hygiene?',
    answer:
      'All dishes are prepared fresh on the day of your event in our sanitized commissary under strict cold-chain and temperature-holding protocols. On-site, every entrée is served in covered brass chafing warmers managed by uniformed banquet attendants wearing food-safe gloves, with dedicated serving utensils per dish to prevent cross-contact.',
  },
  {
    id: 'setup-breakdown',
    question: 'How long do setup, styling, and breakdown take?',
    answer:
      'Our styling brigade typically arrives 3 to 4 hours prior to guest call time to dress the buffet tables, place antique gold chargers, arrange floral centerpieces, and style your custom backdrop arch. Post-event teardown and linen collection begin promptly after program conclusion and take approximately 60 to 90 minutes.',
  },
  {
    id: 'dietary-allergens',
    question: 'Can you accommodate dietary restrictions, Halal needs, or food allergies?',
    answer:
      'Yes. You may declare shellfish, dairy, nut, gluten, or Halal requirements directly on the booking form. Our chefs prepare allergen-safe substitutes in separate cookware upon advance notice and provide clearly labeled tent cards on the buffet line so every guest may dine with complete peace of mind.',
  },
];

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="no-print relative overflow-hidden bg-transparent pt-6 pb-20 sm:pb-24"
      aria-labelledby="faq-heading"
    >
      <LaceSectionDecor floralSize="h-36 w-36 sm:h-48 sm:w-48" floralOpacity="opacity-50" />

      <div className="relative z-10 mx-auto max-w-[900px] px-8 sm:px-10">
        <LaceDividerBand label="Frequently Asked Questions" className="mb-8" />

        <div className="text-center">
          <h2
            id="faq-heading"
            className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-semibold text-[#4A0810] [text-wrap:balance]"
          >
            Planning Details &amp; Policies
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#5E4436]">
            Essential notes regarding reservations, food-safety standards, setup lead times, and dietary care.
          </p>
        </div>

        <div className="mt-8 space-y-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="gilded-frame relative overflow-hidden rounded-2xl bg-[#FBF6EB] transition-shadow"
              >
                <CornerFlourish className="absolute top-1 left-1 h-6 w-6 opacity-65" />
                <CornerFlourish className="absolute top-1 right-1 h-6 w-6 rotate-90 opacity-65" />

                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="relative z-10 flex w-full items-center justify-between gap-4 px-6 py-4 text-left sm:px-7 sm:py-5"
                >
                  <span className="font-display text-base font-semibold text-[#4A0810] sm:text-lg">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D9AF52]/70 bg-[#F4EAD3] text-[#73121E] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-[#73121E] text-[#FBF6EB]' : ''
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="relative z-10 border-t border-[#D9AF52]/30 px-6 pt-3 pb-5 text-sm leading-relaxed text-[#4F382B] sm:px-7"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
