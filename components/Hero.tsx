import React, { useState } from 'react';
import { Logo } from './Logo';
import { Scaled, SheetWithPanel, Panel, Phone, SmsThread, AcceptScreen, SAMPLE_BIZ } from './ProductVisuals';

const CHIPS = [
    { t: 'Website requests land even at 2am', href: '#website-form' },
    { t: 'Quiet quotes chased for you', href: '#chaser' },
    { t: 'Deposit paid before you start', href: '#test-drive' },
];

const customerText = `Hi Jessica, your quote Q0042 from ${SAMPLE_BIZ}: quote.tradeanchor.com.au/q/k7m2x9pa Call 0499 999 999.`;

// 2.0 product visual: the Sheet with the TradeAnchor panel open, and the customer's phone with the quote text.
const HeroVisual = () => (
    <>
        {/* Desktop and tablet */}
        <div className="hidden md:block relative pb-10">
            <Scaled width={960}><SheetWithPanel screen="quote" /></Scaled>
            <div className="absolute -bottom-2 -left-6 lg:-left-10 w-[200px]" aria-hidden="true">
                <Scaled width={250}>
                    <Phone width={250}>
                        <SmsThread title={SAMPLE_BIZ} sub="Text message" height={300} msgs={[{ text: customerText, time: 'Today 4:12 pm' }]} />
                    </Phone>
                </Scaled>
            </div>
        </div>
        {/* Phone: panel and customer phone side by side, readable size */}
        <div className="md:hidden">
            <Scaled width={560}>
                <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', width: 560 }}>
                    <Panel screen="quote" height={520} />
                    <div style={{ marginTop: 10 }}>
                        <Phone width={244}>
                            <AcceptScreen height={480} />
                        </Phone>
                    </div>
                </div>
            </Scaled>
        </div>
    </>
);

export const Hero = () => {
    const videoId = import.meta.env.VITE_YOUTUBE_ID;
    const [videoOpen, setVideoOpen] = useState(false);
    const calendly = import.meta.env.VITE_CALENDLY_URL;

    return (
        <section className="pt-20 pb-8 md:pt-16 md:pb-16 bg-gradient-to-b from-bg-off to-white overflow-hidden">
            <div className="hidden md:block container mx-auto px-5 max-w-[1200px] mb-6">
                <Logo size={44} />
            </div>

            <div className="container mx-auto px-5 max-w-[1200px] grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] gap-8 md:gap-10 items-center">
                <div className="text-center md:text-left">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange/8 border border-orange/20 rounded-full text-[11px] md:text-[12px] uppercase tracking-[0.12em] font-bold text-orange mb-3 md:mb-4">
                        <span className="w-1.5 h-1.5 bg-orange rounded-full"></span>
                        Founding offer for electricians
                    </span>

                    <h1 className="text-[34px] md:text-[54px] leading-[1.06] font-black text-navy mb-3 md:mb-5">
                        Paid before you pick up the tools.
                    </h1>

                    <p className="text-[17px] md:text-[20px] font-semibold text-navy/85 leading-snug mb-4 max-w-[560px] mx-auto md:mx-0">
                        Send a quote from your Google Sheet in a minute. Your customer accepts, pays the deposit and picks a time, all from one text.
                    </p>

                    <ul className="flex flex-col gap-1.5 mb-5 max-w-[560px] mx-auto md:mx-0 text-left w-fit md:w-auto">
                        {CHIPS.map(c => (
                            <li key={c.t}>
                                <a href={c.href} className="inline-flex items-center gap-2 text-[15px] font-semibold text-navy hover:text-orange">
                                    <svg className="w-4 h-4 text-green shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                                    {c.t}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <p className="text-[14px] text-text-muted font-medium mb-4">
                        <span className="font-bold text-navy">$149 a month</span> ex GST &middot; first 30 days free &middot; we set it up for you
                    </p>

                    <div className="flex flex-col sm:flex-row items-center md:items-center gap-3 md:gap-5">
                        <a href="#test-drive" className="flex items-center justify-center w-full sm:w-auto px-7 py-3.5 min-h-[52px] text-base font-bold text-white rounded-xl shadow-btn-primary active:translate-y-0.5 transition-all bg-orange hover:bg-orange-hover">
                            Try the 1-minute demo <span className="ml-2 text-2xl leading-[0] pb-1">&#9656;</span>
                        </a>
                        {calendly && (
                            <a href={calendly} target="_blank" rel="noreferrer" className="min-h-[44px] inline-flex items-center text-[15px] font-bold text-navy underline underline-offset-4 hover:text-orange">
                                Or book a 15-minute fit call
                            </a>
                        )}
                    </div>
                    <p className="text-[13px] text-text-muted mt-2">Build a real quote below and we'll text it to your phone with a live accept link.</p>
                    {videoId && (
                        <button type="button" onClick={() => setVideoOpen(true)} className="mt-2 min-h-[44px] inline-flex items-center gap-2 text-[14px] font-semibold text-navy/80 hover:text-orange">
                            <span className="w-6 h-6 rounded-full bg-navy text-white inline-flex items-center justify-center text-[10px] pl-0.5">&#9654;</span>
                            Watch the video walkthrough
                        </button>
                    )}
                </div>

                <HeroVisual />
            </div>

            {videoOpen && videoId && (
                <div className="fixed inset-0 z-[3000] bg-navy/90 flex items-center justify-center p-4" onClick={() => setVideoOpen(false)} role="dialog" aria-label="Video walkthrough">
                    <div className="w-full max-w-[960px]" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-end mb-2">
                            <button type="button" onClick={() => setVideoOpen(false)} className="min-h-[44px] px-4 text-white font-bold" aria-label="Close video">Close &times;</button>
                        </div>
                        <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden">
                            <iframe
                                className="absolute inset-0 w-full h-full border-0"
                                src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                                title="TradeAnchor video walkthrough"
                                allow="autoplay; encrypted-media; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};
