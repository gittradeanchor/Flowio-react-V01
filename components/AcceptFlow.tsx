
import React, { useState, useEffect, useRef } from 'react';
import { JobItem, QuoteTotals } from '../types';
import { LoadingOrb } from './LoadingOrb';
import { SmsBubble, bookedText } from './SmsBubble';

interface AcceptFlowProps {
    items: JobItem[];
    totals: QuoteTotals;
    customer: {
        name: string;
        email: string;
        phone: string;
        trade: string;
    };
}

// Australian date (dd Mon yyyy), offset in days from today — replaces hard-coded 2025 dates.
const auDate = (offsetDays: number) =>
    new Date(Date.now() + offsetDays * 86400000).toLocaleDateString('en-AU', { day: '2-digit', month: 'short', year: 'numeric' });

export const AcceptFlow = ({ items, totals, customer }: AcceptFlowProps) => {
    // Internal Stages: 
    // 1: PDF Preview (Skipped for now)
    // 2: Accept Modal
    // 3: Pay deposit (demo card, no real charge)
    // 4: Automation Success
    const [step, setStep] = useState<1 | 2 | 3 | 'pick' | 4>(2);

    // Demo deposit: 20% of the quote total, to the cent. The real amount is set per quote by the tradie.
    const depositPct = 20;
    const depositAmount = Math.round(totals.total * depositPct) / 100;
    const balanceAmount = Math.round((totals.total - depositAmount) * 100) / 100;
    const [payState, setPayState] = useState<'idle' | 'processing' | 'paid'>('idle');
    const [receiptRef] = useState(() => 'D' + Math.floor(100000 + Math.random() * 900000));
    
    // Modal Inputs
    const [termsAccepted, setTermsAccepted] = useState(false);
    const [termsError, setTermsError] = useState(false);
    // Pick-a-time, as the real customer page shows it: day rows with Morning and Afternoon (working days only).
    const slotDays = (() => {
        const out: Date[] = [];
        let d = new Date(Date.now() + 2 * 86400000);
        const holiday = (x: Date) => { const md = `${x.getMonth() + 1}-${x.getDate()}`; return ['12-25', '12-26', '1-1', '1-26'].includes(md); };
        while (out.length < 4) { if (d.getDay() !== 0 && d.getDay() !== 6 && !holiday(d)) out.push(new Date(d)); d = new Date(d.getTime() + 86400000); }
        return out;
    })();
    const [slot, setSlot] = useState<{ day: number; win: 'Morning' | 'Afternoon' } | null>(null);

    // Automation Animation State
    const [animStep, setAnimStep] = useState(0);
    const [loadingText, setLoadingText] = useState("Saving the request...");
    const [progress, setProgress] = useState(5);
    
    const containerRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to center on mount and step change
    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, [step]);

    // Animation Logic for Step 4
    useEffect(() => {
        if (step === 4) {
            setAnimStep(0);
            const seq = [
                { t: 800, txt: "Texting you the request...", p: 45 },
                { t: 1800, txt: "Updating your Sheet...", p: 70 },
                { t: 2800, txt: "Holding the time for you...", p: 90 },
                { t: 3500, txt: "Done!", p: 100 }
            ];

            let timeouts: number[] = [];
            
            seq.forEach(s => {
                const tm = window.setTimeout(() => {
                    setLoadingText(s.txt);
                    setProgress(s.p);
                }, s.t);
                timeouts.push(tm);
            });

            const finalTm = window.setTimeout(() => {
                setAnimStep(1);
            }, 3800);
            timeouts.push(finalTm);

            return () => timeouts.forEach(window.clearTimeout);
        }
    }, [step]);

    const slotDay = slot ? slotDays[slot.day] : slotDays[0];
    const dayLabel = slotDay.toLocaleDateString('en-AU', { weekday: 'short', day: 'numeric', month: 'short' }).replace(',', '');
    const winLabel = slot ? slot.win : 'Morning';
    const bookedWhen = `${slotDay.toLocaleDateString('en-AU', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).replace(',', '')} at ${winLabel === 'Morning' ? '8:00AM' : '12:30PM'}`;

    const handleConfirmBooking = () => {
        if (!termsAccepted) { setTermsError(true); return; }
        setStep(3);
    };

    const handlePayDeposit = () => {
        if (payState !== 'idle') return;
        setPayState('processing');
        window.setTimeout(() => setPayState('paid'), 1600);
    };

    return (
        <div ref={containerRef} className="animate-fade-in w-full max-w-[1100px] mx-auto">
            
            {/* STEP 1: PDF PREVIEW */}
            {step === 1 && (
                <div className="grid grid-cols-1 md:grid-cols-[340px_1fr] gap-10 md:gap-16 items-start">
                    <div className="text-center md:text-left">
                        <div className="mb-3">
                            <span className="inline-block bg-orange text-white px-4 py-1.5 rounded-full text-xs font-bold tracking-wider mb-3">CLIENT VIEW</span>
                            <h3 className="text-2xl font-extrabold mb-2">This is what your customer sees</h3>
                        </div>
                        <p className="opacity-90 mb-4">A professional PDF quote sent directly to their phone. Clean, branded, and easy to read.</p>
                        <p className="font-bold text-white">👉 Tap "Accept Quote" to simulate the customer experience</p>
                    </div>

                    <div className="bg-white rounded-xl overflow-hidden shadow-2xl text-navy">
                        {/* Browser Bar Mockup */}
                        <div className="bg-gray-200 p-3 flex items-center gap-3 border-b border-gray-300">
                            <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-400"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-400"></div>
                            </div>
                            <div className="flex-1 bg-white py-1.5 px-3 rounded text-xs text-text-muted font-mono truncate">quote.tradeanchor.com.au/q/k7m2x9pa</div>
                        </div>

                        {/* PDF Content */}
                        <div className="p-6 md:p-10 min-h-[400px] text-sm">
                            <div className="flex flex-col md:flex-row justify-between gap-6 border-b-2 border-border pb-6 mb-6">
                                <div>
                                    {/* customer.name is the Test Drive form's "Business name" field now
                                        (Owner comments.md Tier 2 #10) - it belongs here, not in "Bill To"
                                        below, which is a placeholder for the (uncollected) end customer. */}
                                    <div className="text-xl font-extrabold text-navy mb-2">{customer.name || 'Your Business Name'}</div>
                                    <div className="text-text-muted text-xs">ABN 00 000 000 000 &middot; Licence 000000C</div>
                                </div>
                                <div className="w-16 h-16 bg-bg-off border-2 border-border text-text-muted rounded-xl flex items-center justify-center text-xs font-bold text-center leading-tight">Your<br/>Logo</div>
                            </div>

                            <div className="mb-8">
                                <h3 className="text-xs font-bold text-text-muted uppercase mb-2">Bill To:</h3>
                                <div className="text-base font-semibold">
                                    Your customer<br/>
                                    {customer.email || 'customer@example.com'}<br/>
                                    {customer.phone || '04XX XXX XXX'}<br/>
                                    Sydney, NSW
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                                {[ {l:'Quote ID',v:'Q0004'}, {l:'Quote Date',v:auDate(0)}, {l:'Due Date',v:auDate(14)} ].map((x,i) => (
                                    <div key={i}>
                                        <label className="text-xs text-text-muted uppercase block mb-1">{x.l}</label>
                                        <div className="font-semibold">{x.v}</div>
                                    </div>
                                ))}
                            </div>

                            <table className="w-full mb-8">
                                <thead className="bg-bg-off">
                                    <tr>
                                        <th className="p-3 text-left border-b-2 border-border">Item</th>
                                        <th className="p-3 text-right border-b-2 border-border">Amount</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {items.map((it, i) => (
                                        <tr key={i} className="border-b border-border">
                                            <td className="p-3">{it.name}<br/><span className="text-xs text-text-muted">Qty: {it.qty} @ ${it.rate}</span></td>
                                            <td className="p-3 text-right tabular-nums">${(it.qty * it.rate).toFixed(2)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            <div className="flex flex-col items-end gap-2 mb-8">
                                <div className="flex justify-between w-[200px]"><span>Subtotal:</span><span className="font-semibold">${totals.subtotal.toFixed(2)}</span></div>
                                <div className="flex justify-between w-[200px]"><span>GST (10%):</span><span className="font-semibold">${totals.gst.toFixed(2)}</span></div>
                                <div className="flex justify-between w-[200px] text-lg font-extrabold text-navy border-t-2 border-navy pt-2"><span>Total:</span><span>${totals.total.toFixed(2)}</span></div>
                            </div>

                            <div className="text-center">
                                <button onClick={() => setStep(2)} className="bg-green hover:bg-[#059669] text-white px-6 py-3.5 rounded-xl font-bold text-base transition-colors shadow-lg active:scale-95 transform">Accept quote →</button>
                            </div>
                            
                            <div className="mt-8 pt-6 border-t border-border text-xs text-text-muted">
                                <strong>Terms and Conditions</strong><br/>Valid 30 days.
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* STEP 2: ACCEPT MODAL */}
            {step === 2 && (
                <div className="fixed inset-0 bg-navy/95 backdrop-blur-sm z-[2000] flex items-end md:items-center justify-center p-4" onClick={() => setStep(1)}>
                    <div className="bg-white w-full max-w-[600px] rounded-t-[20px] md:rounded-[20px] p-6 md:p-12 max-h-[90vh] overflow-y-auto pb-28 md:pb-12 text-navy relative animate-fade-in-up" onClick={e => e.stopPropagation()}>
                        <button onClick={() => setStep(1)} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-bg-off text-text-muted flex items-center justify-center text-xl hover:bg-slate-200">×</button>
                        
                        <span className="inline-block bg-orange text-white px-3 py-1 rounded-full text-xs font-bold tracking-wider mb-2">DEMO</span>
                        <h2 className="text-2xl font-black text-navy mb-1">Quote Q0004 from {customer.name || 'your business'}</h2>
                        <p className="text-text-muted text-sm mb-5">This is the page your customer opens from the text. No app, no login.</p>

                        <div className="bg-bg-off p-5 rounded-xl mb-5">
                            {items.map((it, i) => (
                                <div key={i} className="flex justify-between gap-3 text-sm py-1"><span>{it.name} <span className="text-text-muted">&times; {it.qty}</span></span><span className="tabular-nums">${(it.qty * it.rate).toFixed(2)}</span></div>
                            ))}
                            <div className="flex justify-between font-bold text-lg border-t border-border pt-3 mt-2"><span>Total incl GST</span><span className="tabular-nums">${totals.total.toFixed(2)}</span></div>
                            <div className="flex justify-between text-sm text-navy font-semibold mt-3 bg-orange/10 border border-orange/20 rounded-lg px-3 py-2"><span>Deposit due on acceptance ({depositPct}%)</span><span className="tabular-nums">${depositAmount.toFixed(2)}</span></div>
                        </div>

                        <label className="flex items-start gap-3 mb-2 cursor-pointer">
                            <input type="checkbox" className="w-5 h-5 mt-0.5" checked={termsAccepted} onChange={(e) => { setTermsAccepted(e.target.checked); setTermsError(false); }} />
                            <span className="text-sm text-navy leading-snug">I agree to the terms of this quote.</span>
                        </label>
                        {termsError && <p className="text-sm text-red-600 font-medium mb-2" role="alert">Tick the box to accept the quote.</p>}

                        <button onClick={handleConfirmBooking} className="w-full mt-3 bg-navy text-white py-4 rounded-xl font-bold text-base hover:bg-navy-light shadow-btn-navy">Accept quote</button>

                        {/* Trust line: the electrician's own details, not TradeAnchor's (Owner comments.md: "will my customer see your name?" should be no). No emoji — design system rule. */}
                        <div className="text-center text-xs text-text-muted bg-bg-off rounded-lg px-3 py-2.5 border border-border/50 mt-5">
                            Your business name &middot; Your ABN &middot; Your licence no.
                        </div>
                    </div>
                </div>
            )}

            {/* STEP 3: PAY DEPOSIT (DEMO) */}
            {step === 3 && (
                <div className="animate-fade-in flex flex-col items-center">
                    <div className="bg-white text-navy rounded-2xl shadow-2xl w-full max-w-[460px] p-6 md:p-8">
                        <span className="inline-block bg-orange text-white px-3 py-1 rounded-full text-xs font-bold tracking-wider mb-3">DEMO MODE</span>
                        {payState !== 'paid' ? (
                            <>
                                <h2 className="text-2xl font-black mb-1">Pay your deposit</h2>
                                <p className="text-text-muted text-sm mb-5">{customer.name || 'Your tradie'} · Quote #Q0004</p>

                                <div className="bg-bg-off rounded-xl p-4 mb-5 text-sm">
                                    <div className="flex justify-between mb-1.5"><span>Quote total (inc GST)</span><span className="tabular-nums">${totals.total.toFixed(2)}</span></div>
                                    <div className="flex justify-between mb-1.5"><span>Balance after deposit</span><span className="tabular-nums">${balanceAmount.toFixed(2)}</span></div>
                                    <div className="flex justify-between font-extrabold text-lg border-t border-border pt-3 mt-2 text-navy"><span>Deposit due now</span><span className="tabular-nums">${depositAmount.toFixed(2)}</span></div>
                                </div>

                                <div className="space-y-3 mb-5">
                                    <div>
                                        <label className="block text-xs font-bold text-text-muted uppercase mb-1.5">Card number</label>
                                        <div className="w-full p-3 border-2 border-border rounded-lg bg-bg-off text-navy tabular-nums tracking-wider">4242 4242 4242 4242</div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="block text-xs font-bold text-text-muted uppercase mb-1.5">Expiry</label>
                                            <div className="w-full p-3 border-2 border-border rounded-lg bg-bg-off text-navy tabular-nums">12 / 30</div>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-text-muted uppercase mb-1.5">CVC</label>
                                            <div className="w-full p-3 border-2 border-border rounded-lg bg-bg-off text-navy tabular-nums">123</div>
                                        </div>
                                    </div>
                                    <p className="text-xs text-text-muted">A demo card is filled in for you. Nothing real is charged.</p>
                                </div>

                                <button
                                    onClick={handlePayDeposit}
                                    disabled={payState === 'processing'}
                                    className="w-full bg-orange hover:bg-orange-hover disabled:opacity-70 text-white py-4 rounded-xl font-bold text-base shadow-btn-primary transition-colors"
                                >
                                    {payState === 'processing' ? 'Processing...' : `Pay $${depositAmount.toFixed(2)} deposit (demo)`}
                                </button>
                                <p className="text-center text-xs text-text-muted mt-3">The balance is paid to {customer.name || 'your tradie'} when the job is done.</p>
                            </>
                        ) : (
                            <div className="text-center">
                                <div className="w-16 h-16 bg-green text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4 shadow-lg">✓</div>
                                <h2 className="text-2xl font-black mb-1">Deposit paid</h2>
                                <p className="text-text-muted text-sm mb-5">Now they pick a time that suits.</p>
                                <div className="bg-bg-off rounded-xl p-4 text-sm text-left mb-5">
                                    <div className="flex justify-between mb-1.5"><span>Deposit paid</span><span className="font-bold tabular-nums">${depositAmount.toFixed(2)}</span></div>
                                    <div className="flex justify-between mb-1.5"><span>Balance due on completion</span><span className="tabular-nums">${balanceAmount.toFixed(2)}</span></div>
                                    <div className="flex justify-between mb-1.5"><span>Quote</span><span>#Q0004</span></div>
                                    <div className="flex justify-between"><span>Receipt</span><span>{receiptRef} · {auDate(0)}</span></div>
                                </div>
                                <button onClick={() => setStep('pick')} className="w-full bg-navy text-white py-4 rounded-xl font-bold text-base hover:bg-navy-light shadow-btn-navy">Next: pick a time</button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* STEP: PICK A TIME (as the real customer page) */}
            {step === 'pick' && (
                <div className="animate-fade-in flex flex-col items-center">
                    <div className="bg-white text-navy rounded-2xl shadow-2xl w-full max-w-[460px] p-6 md:p-8">
                        <span className="inline-block bg-orange text-white px-3 py-1 rounded-full text-xs font-bold tracking-wider mb-3">DEMO</span>
                        <h2 className="text-2xl font-black mb-1">Pick a time</h2>
                        <p className="text-text-muted text-sm mb-5">Only times you are free show up. Your calendar and working hours decide.</p>
                        <div className="space-y-3 mb-5">
                            {slotDays.map((d, i) => (
                                <div key={i} className="flex items-center justify-between gap-3 border border-border rounded-xl p-3">
                                    <span className="font-bold text-[15px]">{d.toLocaleDateString('en-AU', { weekday: 'short', day: 'numeric', month: 'short' }).replace(',', '')}</span>
                                    <div className="flex gap-2">
                                        {(['Morning', 'Afternoon'] as const).map(w => (
                                            <button key={w} type="button" onClick={() => setSlot({ day: i, win: w })}
                                                className={`min-h-[40px] px-3 rounded-lg border-2 text-sm font-bold ${slot && slot.day === i && slot.win === w ? 'bg-navy border-navy text-white' : 'border-navy text-navy bg-white'}`}>{w}</button>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button onClick={() => slot && setStep(4)} disabled={!slot} className="w-full bg-orange hover:bg-orange-hover disabled:opacity-50 text-white py-4 rounded-xl font-bold text-base shadow-btn-primary">
                            {slot ? `Request ${dayLabel}, ${winLabel.toLowerCase()}` : 'Choose a day and time'}
                        </button>
                    </div>
                </div>
            )}

            {/* STEP 4: AUTOMATION SHOWCASE */}
            {step === 4 && (
                <div className="animate-fade-in min-h-[600px] flex flex-col justify-center">
                    <div className="text-center mb-10">
                        <div className="w-16 h-16 bg-green text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-5 shadow-lg">✓</div>
                        <h2 className="text-[28px] md:text-[32px] font-black mb-2 tracking-normal">Deposit paid. Time requested.</h2>
                        <p className="text-lg opacity-90">Here's what happens next, without you lifting a finger.</p>
                    </div>

                    {/* Animated Processing Container */}
                    <div className="bg-white rounded-2xl p-0 text-center shadow-2xl max-w-[450px] mx-auto relative overflow-hidden min-h-[500px] text-navy w-full">
                         {/* LOADING STATE */}
                         {animStep === 0 && (
                            <div className="absolute inset-0 bg-white z-20 flex flex-col items-center justify-center p-8">
                                <div className="mb-6"><LoadingOrb size={64} state="connecting" /></div>
                                <div className="text-xl font-bold text-navy mb-4">{loadingText}</div>
                                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden max-w-[200px]">
                                    <div className="h-full bg-orange transition-all duration-300 ease-out" style={{ width: `${progress}%` }}></div>
                                </div>
                                <div className="mt-4 text-xs text-text-muted bg-bg-off px-3 py-1 rounded-full border border-border">This will only take 5 seconds</div>
                            </div>
                         )}

                         {/* SUCCESS STATE */}
                         <div className={`p-8 h-full flex flex-col transition-opacity duration-500 ${animStep === 1 ? 'opacity-100' : 'opacity-0'}`}>
                            <div className="mb-6 shrink-0">
                                <div className="w-14 h-14 bg-green text-white rounded-full text-3xl flex items-center justify-center mx-auto mb-3 shadow-lg">✓</div>
                                <h2 className="text-2xl font-black text-navy mb-1 leading-tight">All done for you</h2>
                                <p className="text-xs text-text-muted">What happens after your customer picks a time</p>
                            </div>

                            <div className="flex flex-col gap-2.5 text-left flex-1">
                                 {[
                                    { i: '💬', t: 'You get a text', d: `"Jessica wants ${dayLabel} ${winLabel.toLowerCase()} (Q0004). Confirm:" with a link. The deposit is already paid.`, c: 'bg-orange-50 text-orange-500', delay: 'delay-[50ms]' },
                                    { i: '👍', t: 'You tap Confirm on your phone', d: 'Or Ask for another time. The same buttons sit on the Home screen of your panel.', c: 'bg-green-50 text-green-700', delay: 'delay-[100ms]' },
                                    { i: '📅', t: 'It lands in your Google Calendar', d: 'Suburb only, never the street, so your calendar stays private.', c: 'bg-blue-50 text-blue-600', delay: 'delay-[300ms]' },
                                    { i: '📲', t: 'Your customer is told', d: 'A booking confirmation by text and email, with your number to call.', c: 'bg-sky-50 text-sky-500', delay: 'delay-[500ms]' },
                                    { i: '📊', t: 'Your Sheet keeps up', d: 'The job shows as booked in Jobs. When it is done, send the invoice from the same panel.', c: 'bg-orange-50 text-orange-500', delay: 'delay-[700ms]' }
                                ].map((x, i) => (
                                    <div key={i} className={`bg-white border border-border p-3 rounded-xl flex items-start gap-3 shadow-sm animate-fade-in-up ${x.delay}`}>
                                        <div className={`w-8 h-8 ${x.c} rounded-lg flex items-center justify-center text-base shrink-0 mt-0.5`}>{x.i}</div>
                                        <div className="flex-1">
                                            <div className="font-bold text-navy text-[13px] mb-0.5">{x.t}</div>
                                            <div className="text-xs text-text-muted leading-snug">{x.d}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-4 flex justify-center animate-fade-in-up delay-[800ms]">
                                 <SmsBubble label="The text your customer gets once you confirm" text={bookedText(customer.name || 'Your Business Name', customer.phone || '04XX XXX XXX', bookedWhen)} />
                            </div>

                            <div className="mt-6 pt-4 border-t border-dashed border-border text-center text-xs text-text-muted animate-fade-in-up delay-[900ms]">
                                This is a demo. No real card was charged.
                            </div>
                         </div>
                    </div>

                    <div className="text-center mt-8">
                        <p className="mb-4 text-base text-white">That's the whole flow. We set yours up in your business name.</p>
                        <a href={import.meta.env.VITE_CALENDLY_URL || '#offer'} target="_blank" rel="noreferrer" className="inline-block bg-orange hover:bg-orange-hover text-white px-8 py-4 rounded-xl font-bold text-lg shadow-btn-primary transition-all">
                            Book a 15-minute fit call
                        </a>
                        <div className="mt-3"><a href="#offer" className="inline-flex min-h-[44px] items-center text-white/80 underline font-semibold">See the founding offer</a></div>
                    </div>
                </div>
            )}
        </div>
    );
};
