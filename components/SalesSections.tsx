import React, { useState } from 'react';
import { Scaled, SheetWithPanel, Panel, Phone, SmsThread, RequestFormScreen, PanelScreen, SAMPLE_BIZ } from './ProductVisuals';

// Sales sections for TradeAnchor 2.0 (23 Dec 2026 audit): the request-to-paid journey, the website request form,
// the side panel tour and the Chaser. Copy is sales-first; every feature named here is built in the 2.0 product.

const Eyebrow = ({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) => (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 border rounded-full text-[11px] md:text-[12px] uppercase tracking-[0.12em] font-bold ${dark ? 'bg-white/10 border-white/20 text-white' : 'bg-orange/8 border-orange/20 text-orange'}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${dark ? 'bg-white' : 'bg-orange'}`}></span>
        {children}
    </span>
);

const Tick = ({ light = false }: { light?: boolean }) => (
    <svg className={`w-5 h-5 shrink-0 mt-0.5 ${light ? 'text-[#8FD19E]' : 'text-green'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
);

// ---------------------------------------------------------------------------------------------------------------
// 1. From request to paid
// ---------------------------------------------------------------------------------------------------------------
const STEPS = [
    { t: 'A request comes in', d: 'From your website or your own request link, day or night. You get a text with their name, job and number straight away.', href: '#website-form' },
    { t: 'You quote in a minute', d: 'Pick lines from your price list in the panel. Your logo, GST and deposit are done for you. Tap Send.', href: '#panel' },
    { t: 'They accept and pay the deposit', d: 'One text, one link. No app, no login. They accept, pay your deposit by card and pick a morning or afternoon.', href: '#test-drive' },
    { t: 'Quiet ones get chased', d: 'No answer? Polite reminders go out on a schedule until they reply. Unpaid deposits and unpicked times too.', href: '#chaser' },
    { t: 'You confirm and get paid', d: 'Approve the time from your phone and it lands in your Google Calendar. Send the invoice with a pay link when the job is done.', href: '#included' },
];

export const Journey = () => (
    <section id="how-it-works" className="py-14 md:py-20 bg-white">
        <div className="container mx-auto px-5 max-w-[1200px]">
            <div className="text-center mb-10 max-w-[760px] mx-auto">
                <Eyebrow>How it works</Eyebrow>
                <h2 className="text-[30px] md:text-[42px] font-black text-navy mt-4 mb-3 leading-tight">From the first enquiry to money in the bank.</h2>
                <p className="text-lg text-text-muted leading-relaxed">One system that turns a quote into cash, so you're not chasing people at 9pm.</p>
            </div>
            <ol className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {STEPS.map((s, i) => (
                    <li key={s.t}>
                        <a href={s.href} className="block h-full bg-bg-off border border-border rounded-2xl p-5 hover:border-orange transition-colors">
                            <div className="flex md:block items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-navy text-white flex items-center justify-center text-sm font-black shrink-0 md:mb-3">{i + 1}</div>
                                <div className="text-[18px] font-extrabold text-navy leading-tight md:mb-2">{s.t}</div>
                            </div>
                            <p className="text-[15px] text-text-muted leading-relaxed mt-2 md:mt-0">{s.d}</p>
                        </a>
                    </li>
                ))}
            </ol>
        </div>
    </section>
);

// ---------------------------------------------------------------------------------------------------------------
// 2. Website quote request form
// ---------------------------------------------------------------------------------------------------------------
const alertText = 'New quote request: Jessica Taylor, Parramatta. Lighting. Call 0412 345 678. Open: quote.tradeanchor.com.au/request-manage?t=9f3k';

const FORM_POINTS = [
    'A text and an email to you the second they hit Send, with a one-tap Call button',
    'Every request in your panel: New, Contacted, Quoted, Won',
    'Quote them in one tap. The request moves to Quoted, then Won when they accept',
    'Your customer gets a confirmation email, so they don\'t ring the next sparky',
    'No website? You get your own request link for Google, Facebook or the side of the van',
];

const PhoneCaption = ({ n, children }: { n: number; children: React.ReactNode }) => (
    <div className="text-center text-[14px] font-semibold text-white/85 mt-3 max-w-[260px] mx-auto"><span className="text-[#F0A877] font-black">{n}.</span> {children}</div>
);

export const WebsiteFormSection = () => (
    <section id="website-form" className="py-16 md:py-24 bg-navy text-white overflow-hidden">
        <div className="container mx-auto px-5 max-w-[1200px] grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] gap-10 lg:gap-14 items-center">
            <div>
                <Eyebrow dark>Website quote requests</Eyebrow>
                <h2 className="text-[30px] md:text-[44px] font-black mt-4 mb-4 leading-[1.08]">Your website takes quote requests while you sleep.</h2>
                <p className="text-base md:text-lg text-white/85 leading-relaxed mb-6">We put a quote request form on your website. Someone fills it in at 11:42 at night, and you have their name, suburb, job and number on your phone before they've closed the tab. First to call usually wins the job. Now that's you.</p>
                <ul className="space-y-3 mb-6">
                    {FORM_POINTS.map(p => <li key={p} className="flex gap-3 text-[16px] leading-snug"><Tick light /><span>{p}</span></li>)}
                </ul>
                <p className="text-[14px] text-white/70">Included in your plan. We set it up for you, in your business name.</p>
            </div>
            <div className="-mx-5 lg:mx-0">
                <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory px-5 pb-4 lg:overflow-visible lg:justify-center lg:px-0">
                    <div className="snap-center shrink-0">
                        <Phone width={260}><RequestFormScreen height={470} /></Phone>
                        <PhoneCaption n={1}>Customer asks for a quote at 11:42 pm</PhoneCaption>
                    </div>
                    <div className="snap-center shrink-0">
                        <Phone width={260}><SmsThread title="TradeAnchor" sub="Alert to you" height={470} msgs={[{ text: alertText, time: 'Today 11:42 pm' }]} /></Phone>
                        <PhoneCaption n={2}>You get a text with their number</PhoneCaption>
                    </div>
                    <div className="snap-center shrink-0 lg:hidden xl:block">
                        <div className="w-[260px] flex justify-center"><Scaled width={300}><Panel screen="requests" height={500} /></Scaled></div>
                        <PhoneCaption n={3}>It waits in your panel, one tap to quote</PhoneCaption>
                    </div>
                </div>
                <p className="lg:hidden text-center text-[12px] text-white/60 px-5">Swipe to see all three</p>
            </div>
        </div>
    </section>
);

// ---------------------------------------------------------------------------------------------------------------
// 3. The 2.0 side panel tour
// ---------------------------------------------------------------------------------------------------------------
const TABS: { id: PanelScreen; label: string; title: string; d: string }[] = [
    { id: 'home', label: 'Home', title: 'Your day at a glance', d: 'Who wants a time, how many quotes are waiting, what is booked and what is unpaid. Approve a booking in one tap.' },
    { id: 'quote', label: 'Quote', title: 'A quote in about a minute', d: 'Find a past customer, pick lines from your price list or a kit, tick the deposit. The Sheet shows the finished quote as you type. Tap Send.' },
    { id: 'requests', label: 'Requests', title: 'Website requests, ready to work', d: 'New, Contacted, Quoted, Won. Call them, mark them called, or start their quote in one tap.' },
    { id: 'jobs', label: 'Jobs', title: 'Every job and where it is at', d: 'Sent, accepted, deposit paid, booked, invoiced. Resend a quote, mark an invoice paid, or quote them again.' },
    { id: 'prices', label: 'Prices', title: 'Your price list, built for you', d: 'We build it at setup. Add items, paste lines, save common jobs as kits so a switchboard quote is three taps.' },
    { id: 'followups', label: 'Follow-ups', title: 'Chasing, your way', d: 'Pick On, Ask me first or Off. Choose which reminders go out and when your daily summary text lands.' },
];

export const PanelTour = () => {
    const [tab, setTab] = useState<PanelScreen>('home');
    const cur = TABS.find(t => t.id === tab)!;
    return (
        <section id="panel" className="py-16 md:py-24 bg-bg-off">
            <div className="container mx-auto px-5 max-w-[1200px]">
                <div className="text-center mb-8 max-w-[780px] mx-auto">
                    <Eyebrow>TradeAnchor 2.0</Eyebrow>
                    <h2 className="text-[30px] md:text-[42px] font-black text-navy mt-4 mb-3 leading-tight">Everything runs from one panel inside your Google Sheet.</h2>
                    <p className="text-base md:text-lg text-text-muted leading-relaxed">Open the TradeAnchor panel and do the lot from there. Your Sheet becomes a locked, live quote that fills in as you go, so nothing gets overwritten by accident. Your partner, apprentice and office can use it too, same price.</p>
                </div>

                <div role="tablist" aria-label="Panel screens" className="flex gap-2 overflow-x-auto pb-2 mb-6 md:justify-center -mx-5 px-5">
                    {TABS.map(t => (
                        <button
                            key={t.id} role="tab" aria-selected={tab === t.id} type="button" onClick={() => setTab(t.id)}
                            className={`shrink-0 min-h-[44px] px-4 rounded-xl border-2 font-bold text-[15px] transition-colors ${tab === t.id ? 'bg-navy border-navy text-white' : 'bg-white border-navy text-navy hover:bg-white/60'}`}
                        >{t.label}</button>
                    ))}
                </div>

                <div className="text-center mb-6 max-w-[640px] mx-auto" aria-live="polite">
                    <div className="text-xl font-extrabold text-navy">{cur.title}</div>
                    <p className="text-[15px] text-text-muted mt-1 leading-relaxed">{cur.d}</p>
                </div>

                <div className="hidden md:block max-w-[1000px] mx-auto"><Scaled width={960}><SheetWithPanel screen={tab} /></Scaled></div>
                <div className="md:hidden flex justify-center"><Panel screen={tab} height={540} /></div>
            </div>
        </section>
    );
};

// ---------------------------------------------------------------------------------------------------------------
// 4. Chaser
// ---------------------------------------------------------------------------------------------------------------
const CHASE = [
    { time: 'Quote sent, Monday 4:12 pm', text: `Hi Jessica, your quote Q0042 from ${SAMPLE_BIZ}: quote.tradeanchor.com.au/q/k7m2x9pa Call 0499 999 999.` },
    { time: 'Day 2, no answer', text: `Jessica, ${SAMPLE_BIZ}: got quote Q0042 ($2,299.00)? quote.tradeanchor.com.au/q/k7m2x9pa Call 0499 999 999. Reply STOP to opt out.` },
    { time: 'Day 5', text: `Jessica, ${SAMPLE_BIZ}: questions on quote Q0042? quote.tradeanchor.com.au/q/k7m2x9pa Call 0499 999 999. Reply STOP to opt out.` },
];

const CHASE_POINTS = [
    { t: 'Quotes with no answer', d: 'Reminders on day 2, 5 and 9, then it stops.' },
    { t: 'Deposits not paid', d: 'Accepted but not paid? A nudge on day 1 and day 3.' },
    { t: 'No time picked', d: 'Paid but not booked? They get a link to pick a time.' },
    { t: 'Unpaid invoices', d: 'A reminder with the amount and a pay link.' },
    { t: 'A summary text for you', d: 'At the time you pick: how many quotes are waiting and the oldest one.' },
];

export const ChaserSection = () => (
    <section id="chaser" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-5 max-w-[1200px] grid grid-cols-1 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-10 md:gap-14 items-center">
            <div>
                <Eyebrow>Chaser, included for founders</Eyebrow>
                <h2 className="text-[30px] md:text-[42px] font-black text-navy mt-4 mb-4 leading-tight">Quotes that go quiet get chased for you.</h2>
                <p className="text-base md:text-lg text-text-muted leading-relaxed mb-6">Plenty of quotes never get a yes or a no. Chaser follows them up by text, in your business name, until they answer or opt out. Only between 8am and 7pm, never on Sunday. You pick On, Ask me first, or Off.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {CHASE_POINTS.map(p => (
                        <div key={p.t} className="flex gap-3 bg-bg-off border border-border rounded-xl p-4">
                            <Tick />
                            <div><div className="font-extrabold text-navy leading-tight">{p.t}</div><div className="text-[14px] text-text-muted leading-snug mt-0.5">{p.d}</div></div>
                        </div>
                    ))}
                </div>
                <p className="text-[15px] font-bold text-navy">Every job that comes back after a reminder is counted, so you can see what Chaser won for you. One extra switchboard a month pays for the year.</p>
            </div>
            <div className="flex justify-center">
                <Phone width={300}><SmsThread title={SAMPLE_BIZ} sub="What your customer receives" height={500} msgs={CHASE} /></Phone>
            </div>
        </div>
    </section>
);
