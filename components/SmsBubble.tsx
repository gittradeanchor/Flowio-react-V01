import React from 'react';

// The exact customer texts from the short-text release (sms-wording-20261220.md), shown in the demo so the landing
// page matches what customers really receive. Quote and booking texts carry no opt-out line.
export const SAMPLE_LINK = 'https://quote.tradeanchor.com.au/q/k7m2x9pa';

export const quoteArrivalText = (business: string, callNumber: string, quoteRef = 'Q0004', first = 'Jessica') =>
    `Hi ${first}, your quote ${quoteRef} from ${business}: ${SAMPLE_LINK} Call ${callNumber}.`;

export const bookedText = (business: string, callNumber: string, when: string, quoteRef = 'Q0004', first = 'Jessica') =>
    `Hi ${first}, ${business}: booked for ${when}. Ref ${quoteRef}. Call ${callNumber}.`;

export const SmsBubble = ({ label, text, dark = false }: { label: string; text: string; dark?: boolean }) => (
    <div className="text-left">
        <div className={`text-[11px] font-bold uppercase tracking-wider mb-1.5 ${dark ? 'text-white/70' : 'text-text-muted'}`}>{label}</div>
        <div className="bg-bg-off border border-border text-navy rounded-2xl rounded-tl-sm px-4 py-3 text-[14px] leading-snug break-words max-w-[340px]">{text}</div>
        <div className={`text-[11px] mt-1 ${dark ? 'text-white/60' : 'text-text-muted'}`}>1 text, in your business name. Your number is in it, so they call you.</div>
    </div>
);
