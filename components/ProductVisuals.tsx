import React, { useLayoutEffect, useRef, useState } from 'react';

// TradeAnchor 2.0 product visuals, drawn in HTML so they stay sharp at every size and match the real product.
// Layouts follow the live 2.0 side panel (bottom nav Home, Quote, Jobs, Prices, Settings; copper New quote button;
// Quote requests line; Today counts), the locked live quote preview on the Quote tab, the Copper & Ink website
// request form and the tradie request page (see 04_Production docs/screens, 13-22 Dec 2026).
// All names, numbers and prices are sample data.

export const SAMPLE_BIZ = 'Sparks Electrical';
const INK = '#1C1917';
const COPPER = '#B4501A';
const PAPER = '#F6F1E9';
const LINE = '#E4DCCF';
const MUTED = '#57534E';
const GREEN = '#2F6B3F';

// Renders children at a fixed design width and scales the whole thing to fit its container (never above 1x).
export const Scaled = ({ width, children, className = '' }: { width: number; children: React.ReactNode; className?: string }) => {
    const outer = useRef<HTMLDivElement>(null);
    const inner = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(1);
    const [h, setH] = useState(0);
    useLayoutEffect(() => {
        const measure = () => {
            if (!outer.current || !inner.current) return;
            setScale(Math.min(1, outer.current.offsetWidth / width));
            setH(inner.current.offsetHeight);
        };
        measure();
        const ro = new ResizeObserver(measure);
        if (outer.current) ro.observe(outer.current);
        if (inner.current) ro.observe(inner.current);
        return () => ro.disconnect();
    }, [width]);
    return (
        <div ref={outer} className={className} style={{ width: '100%', height: h ? h * scale : undefined, overflow: 'hidden' }}>
            <div ref={inner} style={{ width, transform: `scale(${scale})`, transformOrigin: 'top left' }}>{children}</div>
        </div>
    );
};

// ---------------------------------------------------------------------------------------------------------------
// Side panel
// ---------------------------------------------------------------------------------------------------------------
export type PanelScreen = 'home' | 'requests' | 'quote' | 'jobs' | 'prices' | 'followups';

const Btn = ({ children, primary = false }: { children: React.ReactNode; primary?: boolean }) => (
    <div style={{ border: `2px solid ${primary ? COPPER : INK}`, background: primary ? COPPER : '#fff', color: primary ? '#fff' : INK, borderRadius: 6, padding: '9px 8px', textAlign: 'center', fontWeight: 700, fontSize: 13, fontFamily: 'Archivo, sans-serif' }}>{children}</div>
);
const Row = ({ children, accent = false }: { children: React.ReactNode; accent?: boolean }) => (
    <div style={{ border: `1px solid ${accent ? COPPER : LINE}`, background: accent ? '#FBF3EC' : '#fff', borderRadius: 6, padding: '8px 10px', fontSize: 12.5, color: INK }}>{children}</div>
);
const Label = ({ children }: { children: React.ReactNode }) => (
    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: COPPER, marginTop: 4 }}>{children}</div>
);
const Pill = ({ children, tone }: { children: React.ReactNode; tone: 'green' | 'copper' | 'ink' | 'muted' }) => {
    const c = { green: GREEN, copper: COPPER, ink: INK, muted: MUTED }[tone];
    return <span style={{ fontSize: 10.5, fontWeight: 700, color: c, border: `1px solid ${c}`, borderRadius: 999, padding: '1px 7px', whiteSpace: 'nowrap' }}>{children}</span>;
};
const Toggle = ({ on = true }: { on?: boolean }) => (
    <span style={{ width: 30, height: 17, borderRadius: 999, background: on ? GREEN : '#D6CCBC', position: 'relative', display: 'inline-block', flexShrink: 0 }}>
        <span style={{ position: 'absolute', top: 2, left: on ? 15 : 2, width: 13, height: 13, borderRadius: 999, background: '#fff' }} />
    </span>
);

const ScreenHome = () => (
    <>
        <Btn primary>New quote</Btn>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}><Btn>New invoice</Btn><Btn>Find a job</Btn></div>
        <Row accent><span style={{ fontWeight: 700 }}>Quote requests: 2 new</span> <span style={{ color: MUTED }}>&middot; last one 11:42 pm</span></Row>
        <Label>Waiting for you</Label>
        <Row>
            <div style={{ fontWeight: 700 }}>Jessica T wants Tue 12 Jan, morning</div>
            <div style={{ color: MUTED, fontSize: 11.5 }}>Q0042 &middot; deposit paid $459.80</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginTop: 6 }}>
                <div style={{ background: INK, color: '#fff', borderRadius: 5, textAlign: 'center', fontWeight: 700, fontSize: 12, padding: '5px 0' }}>Approve</div>
                <div style={{ border: `1.5px solid ${INK}`, borderRadius: 5, textAlign: 'center', fontWeight: 700, fontSize: 12, padding: '4px 0' }}>Another time</div>
            </div>
        </Row>
        <Label>Today</Label>
        <div style={{ fontSize: 13, fontWeight: 700, color: INK }}>4 quotes waiting, oldest 3 days</div>
        <Row>Waiting for reply: <b>4</b> <span style={{ color: MUTED }}>$6,815.00</span></Row>
        <Row>Booked: <b>3</b> <span style={{ color: MUTED }}>$4,120.00</span></Row>
        <Row>Unpaid invoices: <b>1</b> <span style={{ color: MUTED }}>$860.00</span></Row>
    </>
);

const ScreenRequests = () => (
    <>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', border: `1.5px solid ${INK}`, borderRadius: 6, overflow: 'hidden', fontSize: 11.5, fontWeight: 700, textAlign: 'center' }}>
            {['New', 'Contacted', 'Quoted', 'Won'].map((t, i) => <div key={t} style={{ padding: '6px 0', background: i === 0 ? INK : '#fff', color: i === 0 ? '#fff' : INK }}>{t}</div>)}
        </div>
        {[
            { n: 'Jessica Taylor', s: 'Parramatta', j: 'Lighting', t: '11:42 pm', d: 'Four downlights in the kitchen.', w: 'This week' },
            { n: 'Mark Chen', s: 'Ryde', j: 'Switchboard', t: '6:10 am', d: 'Old fuse board keeps tripping.', w: 'As soon as possible' },
        ].map(r => (
            <Row key={r.n}>
                <div><b>{r.n}</b> <span style={{ color: COPPER, fontSize: 11 }}>New</span></div>
                <div style={{ color: MUTED, fontSize: 11.5 }}>{r.s} | {r.j} | {r.t}</div>
                <div style={{ margin: '3px 0' }}>{r.d}</div>
                <div style={{ color: MUTED, fontSize: 11.5 }}>{r.w}</div>
                <div style={{ display: 'flex', gap: 10, fontSize: 12, margin: '4px 0 6px', color: COPPER, textDecoration: 'underline' }}><span>Call</span><span>Text</span></div>
                <div style={{ display: 'grid', gap: 5 }}><Btn>I've called them</Btn><Btn>New quote for them</Btn></div>
            </Row>
        ))}
    </>
);

export const SAMPLE_LINES = [
    { d: 'Double power point, supply and fit', q: 2, r: 150 },
    { d: 'LED downlight, supply and fit', q: 4, r: 85 },
    { d: 'Switchboard upgrade with safety switches', q: 1, r: 1450 },
];
const sub = SAMPLE_LINES.reduce((s, l) => s + l.q * l.r, 0);
export const SAMPLE_TOTALS = { sub, gst: sub * 0.1, total: sub * 1.1 };
const money = (n: number) => '$' + n.toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const ScreenQuote = () => (
    <>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: MUTED }}>Customer (type to find a past customer)</div>
        <Row>Jessica Taylor</Row>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: MUTED }}>Job site</div>
        <Row>14 Example St, Parramatta</Row>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: MUTED }}>Lines</div>
        {SAMPLE_LINES.map(l => (
            <Row key={l.d}><div style={{ display: 'flex', justifyContent: 'space-between', gap: 6 }}><span>{l.d}</span><span style={{ color: MUTED, whiteSpace: 'nowrap' }}>{l.q} &times; ${l.r}</span></div></Row>
        ))}
        <div style={{ fontSize: 12, color: COPPER, fontWeight: 700 }}>+ Add a line or a kit</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12.5 }}>
            <span style={{ width: 15, height: 15, borderRadius: 3, background: INK, color: '#fff', fontSize: 11, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>&#10003;</span>
            Take a 20% deposit
        </div>
    </>
);
const QuoteFooter = () => (
    <div style={{ background: PAPER, borderTop: `1px solid ${LINE}`, padding: '8px 10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
                <div style={{ fontSize: 10.5, color: INK }}>Total incl GST</div>
                <div style={{ fontSize: 19, fontWeight: 800, color: COPPER, fontFamily: 'Archivo, sans-serif', lineHeight: 1.1 }}>{money(SAMPLE_TOTALS.total)}</div>
            </div>
            <div style={{ fontSize: 10.5, color: MUTED, textAlign: 'right' }}>Subtotal ex GST {money(SAMPLE_TOTALS.sub)}<br />GST {money(SAMPLE_TOTALS.gst)}</div>
        </div>
        <div style={{ fontSize: 11, color: GREEN, fontWeight: 700, margin: '3px 0 6px' }}>Ready to send</div>
        <Btn primary>Send quote</Btn>
    </div>
);

const ScreenJobs = () => (
    <>
        <Row><span style={{ color: MUTED }}>Find a job or customer</span></Row>
        {[
            { id: 'Q0042', n: 'Jessica Taylor', v: '$2,299.00', p: <Pill tone="copper">Picking a time</Pill> },
            { id: 'Q0041', n: 'Mark Chen', v: '$1,320.00', p: <Pill tone="green">Deposit paid</Pill> },
            { id: 'Q0040', n: 'Priya Shah', v: '$640.00', p: <Pill tone="green">Booked Tue AM</Pill> },
            { id: 'Q0039', n: 'Tom Walsh', v: '$3,980.00', p: <Pill tone="muted">Waiting 3 days</Pill> },
            { id: 'INV-0012', n: 'Lee Russo', v: '$860.00', p: <Pill tone="ink">Invoice sent</Pill> },
        ].map(j => (
            <Row key={j.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                    <div><b>{j.n}</b><div style={{ color: MUTED, fontSize: 11.5 }}>{j.id} &middot; {j.v}</div></div>
                    {j.p}
                </div>
            </Row>
        ))}
    </>
);

const ScreenPrices = () => (
    <>
        <Row><span style={{ color: MUTED }}>Search your prices</span></Row>
        {[
            ['Double power point, supply and fit', '$150'], ['LED downlight, supply and fit', '$85'], ['Ceiling fan install', '$250'],
            ['Smoke alarm, 240V hardwired', '$165'], ['Switchboard upgrade with safety switches', '$1,450'], ['EV charger install', '$1,290'],
        ].map(([d, p]) => (
            <Row key={d}><div style={{ display: 'flex', justifyContent: 'space-between', gap: 6 }}><span>{d}</span><b>{p}</b></div></Row>
        ))}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}><Btn>Add an item</Btn><Btn>Save as a kit</Btn></div>
    </>
);

const ScreenFollowups = () => (
    <>
        <div style={{ fontSize: 13, color: INK }}>Chase quiet quotes for you, by text.</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr 1fr', border: `1.5px solid ${INK}`, borderRadius: 6, overflow: 'hidden', fontSize: 11.5, fontWeight: 700, textAlign: 'center' }}>
            {['On', 'Ask me first', 'Off'].map((t, i) => <div key={t} style={{ padding: '6px 0', background: i === 0 ? INK : '#fff', color: i === 0 ? '#fff' : INK }}>{t}</div>)}
        </div>
        {['Quotes with no answer', 'Deposits not paid', 'Accepted, no time picked', 'Nudge me about unconfirmed bookings'].map(t => (
            <Row key={t}><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}><span>{t}</span><Toggle /></div></Row>
        ))}
        <Row><div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Daily summary text</span><b>Morning</b></div></Row>
        <Row><div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Deposit</span><b>20%</b></div></Row>
    </>
);

const TITLES: Record<PanelScreen, string> = { home: '', requests: 'Quote requests', quote: 'Quote Q0042', jobs: 'Jobs', prices: 'Prices', followups: 'Follow-ups' };
const NAV_OF: Record<PanelScreen, string> = { home: 'Home', requests: 'Home', quote: 'Quote', jobs: 'Jobs', prices: 'Prices', followups: 'Settings' };

export const Panel = ({ screen = 'home', height = 520 }: { screen?: PanelScreen; height?: number }) => (
    <div style={{ width: 300, height, background: '#F1EEE8', borderRadius: 14, padding: 8, display: 'flex', flexDirection: 'column', fontFamily: "'Source Sans 3', system-ui, sans-serif" }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 6px 8px', fontSize: 15, color: '#3C3A36' }}>
            <span>TradeAnchor</span><span style={{ fontSize: 18, lineHeight: 1 }}>&times;</span>
        </div>
        <div style={{ flex: 1, background: '#fff', borderRadius: 10, display: 'flex', flexDirection: 'column', overflow: 'hidden', minHeight: 0 }}>
            {TITLES[screen] && <div style={{ padding: '10px 10px 4px', fontFamily: 'Archivo, sans-serif', fontWeight: 800, fontSize: 16, color: INK }}>{TITLES[screen]}</div>}
            <div style={{ flex: 1, overflow: 'hidden', padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {screen === 'home' && <ScreenHome />}
                {screen === 'requests' && <ScreenRequests />}
                {screen === 'quote' && <ScreenQuote />}
                {screen === 'jobs' && <ScreenJobs />}
                {screen === 'prices' && <ScreenPrices />}
                {screen === 'followups' && <ScreenFollowups />}
            </div>
            {screen === 'quote' && <QuoteFooter />}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', borderTop: `1px solid ${LINE}`, fontSize: 11.5, fontWeight: 700, color: INK, textAlign: 'center' }}>
                {['Home', 'Quote', 'Jobs', 'Prices', 'Settings'].map(n => (
                    <div key={n} style={{ padding: '7px 0 8px', borderTop: n === NAV_OF[screen] ? `3px solid ${COPPER}` : '3px solid transparent' }}>{n}</div>
                ))}
            </div>
        </div>
    </div>
);

// ---------------------------------------------------------------------------------------------------------------
// Google Sheet with the panel open: the locked live quote preview on the left, the panel on the right.
// ---------------------------------------------------------------------------------------------------------------
const cell: React.CSSProperties = { borderRight: '1px solid #E2E2E2', borderBottom: '1px solid #E2E2E2', padding: '0 6px', fontSize: 12, height: 22, display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', overflow: 'hidden' };

export const SheetWithPanel = ({ screen = 'quote' }: { screen?: PanelScreen }) => (
    <div style={{ width: 960, background: '#fff', borderRadius: 12, overflow: 'hidden', border: '1px solid #D6D3CD', boxShadow: '0 30px 60px -20px rgba(28,25,23,0.35)', fontFamily: 'Arial, sans-serif', color: '#202124' }}>
        {/* Title and menu bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px 4px' }}>
            <div style={{ width: 24, height: 30, background: '#0F9D58', borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: 13, height: 13, border: '2px solid #fff', borderRadius: 1 }} />
            </div>
            <div>
                <div style={{ fontSize: 15 }}>{SAMPLE_BIZ} quotes</div>
                <div style={{ display: 'flex', gap: 12, fontSize: 12.5, color: '#444' }}>
                    {['File', 'Edit', 'View', 'Insert', 'Format', 'Data', 'Tools', 'Extensions', 'Help'].map(m => <span key={m}>{m}</span>)}
                    <span style={{ background: '#FBF3EC', color: COPPER, fontWeight: 700, padding: '0 4px', borderRadius: 3 }}>TradeAnchor</span>
                </div>
            </div>
        </div>
        <div style={{ height: 30, margin: '6px 12px', background: '#EEF2F8', borderRadius: 15 }} />
        <div style={{ display: 'flex' }}>
            {/* Grid with the live preview */}
            <div style={{ flex: 1, borderTop: '1px solid #E2E2E2', position: 'relative' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '36px 250px 50px 50px 90px 100px 1fr', background: '#F8F9FA', fontSize: 11, color: '#5F6368' }}>
                    {['', 'A', 'B', 'C', 'D', 'E', 'F'].map((c, i) => <div key={i} style={{ ...cell, justifyContent: 'center', height: 20 }}>{c}</div>)}
                </div>
                {(() => {
                    const rows: React.ReactNode[][] = [
                        [<b style={{ fontSize: 15, color: '#1F3A5F' }}>SPARKS ELECTRICAL</b>, '', '', '', <b style={{ fontSize: 15, color: '#1F3A5F' }}>QUOTE Q0042</b>, ''],
                        ['ABN 00 000 000 000 | Licence 000000C', '', '', '', <span style={{ marginLeft: 'auto' }}>Valid until 22/01/2027</span>, ''],
                        [<b>Jessica Taylor</b>, '', '', '', '', ''],
                        ['14 Example St, Parramatta NSW', '', '', '', '', ''],
                        ['__HEAD__'],
                        ...SAMPLE_LINES.map(l => [l.d, String(l.q), 'ea', '$' + l.r.toFixed(2), '$' + (l.q * l.r).toFixed(2), '']),
                        ['', '', '', '', '', ''],
                        ['', '', '', <b>Subtotal ex GST</b>, money(SAMPLE_TOTALS.sub), ''],
                        ['', '', '', <b>GST</b>, money(SAMPLE_TOTALS.gst), ''],
                        ['__TOTAL__'],
                        ['', '', '', '', '', ''],
                        [<span style={{ color: '#666' }}>Deposit 20% due on acceptance: {money(SAMPLE_TOTALS.total * 0.2)}</span>, '', '', '', '', ''],
                        [<span style={{ color: '#666' }}>Terms: valid for 30 days.</span>, '', '', '', '', ''],
                        ['', '', '', '', '', ''], ['', '', '', '', '', ''], ['', '', '', '', '', ''],
                    ];
                    return rows.map((r, i) => {
                        if (r[0] === '__HEAD__') return (
                            <div key={i} style={{ display: 'grid', gridTemplateColumns: '36px 250px 50px 50px 90px 100px 1fr' }}>
                                <div style={{ ...cell, justifyContent: 'center', background: '#F8F9FA', fontSize: 11, color: '#5F6368' }}>{i + 1}</div>
                                {['Description', 'Qty', 'Unit', 'Price', 'Amount'].map(h => <div key={h} style={{ ...cell, background: '#1F3A5F', color: '#fff', fontWeight: 700 }}>{h}</div>)}
                                <div style={cell} />
                            </div>
                        );
                        if (r[0] === '__TOTAL__') return (
                            <div key={i} style={{ display: 'grid', gridTemplateColumns: '36px 250px 50px 50px 90px 100px 1fr' }}>
                                <div style={{ ...cell, justifyContent: 'center', background: '#F8F9FA', fontSize: 11, color: '#5F6368' }}>{i + 1}</div>
                                <div style={cell} /><div style={cell} /><div style={cell} />
                                <div style={{ ...cell, background: '#1F3A5F', color: '#fff', fontWeight: 700 }}>Total incl GST</div>
                                <div style={{ ...cell, background: '#1F3A5F', color: '#fff', fontWeight: 700 }}>{money(SAMPLE_TOTALS.total)}</div>
                                <div style={cell} />
                            </div>
                        );
                        return (
                            <div key={i} style={{ display: 'grid', gridTemplateColumns: '36px 250px 50px 50px 90px 100px 1fr' }}>
                                <div style={{ ...cell, justifyContent: 'center', background: '#F8F9FA', fontSize: 11, color: '#5F6368' }}>{i + 1}</div>
                                {r.map((c, j) => <div key={j} style={{ ...cell, overflow: 'visible' }}>{c}</div>)}
                            </div>
                        );
                    });
                })()}
                <div style={{ display: 'flex', gap: 18, padding: '8px 14px', fontSize: 12.5, borderTop: '1px solid #E2E2E2', background: '#F8F9FA' }}>
                    {['Quote', 'My jobs', 'Prices'].map((t, i) => (
                        <span key={t} style={{ color: i === 0 ? '#0B57D0' : '#444', fontWeight: i === 0 ? 700 : 400 }}>&#128274; {t}</span>
                    ))}
                </div>
            </div>
            <div style={{ padding: '0 10px 10px', background: '#F9FBFD' }}>
                <Panel screen={screen} height={505} />
            </div>
        </div>
    </div>
);

// ---------------------------------------------------------------------------------------------------------------
// Phone frame and text thread
// ---------------------------------------------------------------------------------------------------------------
export const Phone = ({ children, width = 300 }: { children: React.ReactNode; width?: number }) => (
    <div style={{ width, background: INK, border: '1px solid #57534E', borderRadius: 38, padding: 10, boxShadow: '0 30px 50px -20px rgba(28,25,23,0.45)' }}>
        <div style={{ background: '#fff', borderRadius: 30, overflow: 'hidden', position: 'relative' }}>
            <div style={{ height: 26, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 22px', fontSize: 11, fontWeight: 700, color: INK, fontFamily: "'Source Sans 3', sans-serif" }}>
                <span>9:41</span><span style={{ width: 70, height: 18, background: INK, borderRadius: 12 }} /><span>5G</span>
            </div>
            {children}
        </div>
    </div>
);

export type Msg = { text: string; time?: string; from?: 'them' | 'me' };

export const SmsThread = ({ title, sub, msgs, height = 440 }: { title: string; sub?: string; msgs: Msg[]; height?: number }) => (
    <div style={{ height, display: 'flex', flexDirection: 'column', fontFamily: "'Source Sans 3', system-ui, sans-serif" }}>
        <div style={{ textAlign: 'center', padding: '6px 10px 10px', borderBottom: `1px solid ${LINE}` }}>
            <div style={{ width: 34, height: 34, borderRadius: 999, background: COPPER, color: '#fff', margin: '0 auto 3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontFamily: 'Archivo, sans-serif' }}>{title[0]}</div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: INK }}>{title}</div>
            {sub && <div style={{ fontSize: 10.5, color: MUTED }}>{sub}</div>}
        </div>
        <div style={{ flex: 1, padding: 10, display: 'flex', flexDirection: 'column', gap: 8, overflow: 'hidden', background: '#fff' }}>
            {msgs.map((m, i) => (
                <div key={i} style={{ alignSelf: m.from === 'me' ? 'flex-end' : 'flex-start', maxWidth: '86%' }}>
                    {m.time && <div style={{ fontSize: 10, color: MUTED, textAlign: 'center', margin: '2px 0 4px' }}>{m.time}</div>}
                    <div style={{ background: m.from === 'me' ? '#0B84FF' : '#ECE8E1', color: m.from === 'me' ? '#fff' : INK, borderRadius: 16, padding: '8px 11px', fontSize: 12.5, lineHeight: 1.35, wordBreak: 'break-word' }}>{m.text}</div>
                </div>
            ))}
        </div>
    </div>
);

// Website request form (Copper & Ink look, as live on quote.tradeanchor.com.au).
const field = (label: string, value = '', tall = false) => (
    <div>
        <div style={{ fontSize: 11.5, fontWeight: 700, color: INK, marginBottom: 3 }}>{label}</div>
        <div style={{ background: '#fff', border: `1px solid ${LINE}`, borderRadius: 6, padding: '7px 9px', fontSize: 12, color: INK, minHeight: tall ? 46 : undefined }}>{value}</div>
    </div>
);
export const RequestFormScreen = ({ height = 440 }: { height?: number }) => (
    <div style={{ height, background: PAPER, padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: 8, fontFamily: "'Source Sans 3', system-ui, sans-serif", overflow: 'hidden' }}>
        <div style={{ fontFamily: 'Archivo, sans-serif', fontWeight: 800, fontSize: 17, lineHeight: 1.15, color: INK }}>Request a quote from {SAMPLE_BIZ}</div>
        <div style={{ fontSize: 11.5, color: MUTED }}>Tell us about the job. We will get back to you with a quote or a call.</div>
        {field('Your name', 'Jessica Taylor')}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>{field('Mobile or phone', '0412 345 678')}{field('Suburb', 'Parramatta')}</div>
        {field('What do you need?', 'Lighting')}
        {field('Tell us more', 'Four downlights in the kitchen.')}
        <div style={{ background: COPPER, color: '#fff', borderRadius: 6, textAlign: 'center', padding: '9px 0', fontWeight: 700, fontSize: 13, fontFamily: 'Archivo, sans-serif' }}>Request my quote</div>
        <div style={{ fontSize: 10.5, color: MUTED, textAlign: 'center', textDecoration: 'underline' }}>Powered by TradeAnchor</div>
    </div>
);

// Customer accept page on the phone (summary, deposit notice, agree tick, Accept).
export const AcceptScreen = ({ height = 440 }: { height?: number }) => (
    <div style={{ height, background: '#fff', padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: 7, fontFamily: "'Source Sans 3', system-ui, sans-serif", overflow: 'hidden', color: INK }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div><div style={{ fontWeight: 800, fontFamily: 'Archivo, sans-serif', fontSize: 14 }}>{SAMPLE_BIZ}</div><div style={{ fontSize: 10, color: MUTED }}>ABN 00 000 000 000</div></div>
            <div style={{ textAlign: 'right' }}><div style={{ fontWeight: 800, fontFamily: 'Archivo, sans-serif', fontSize: 14 }}>QUOTE</div><div style={{ fontSize: 10, color: MUTED }}>Q0042</div></div>
        </div>
        <div style={{ borderTop: `3px solid ${INK}` }} />
        {SAMPLE_LINES.map(l => (
            <div key={l.d} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, borderBottom: `1px solid ${LINE}`, paddingBottom: 4, gap: 6 }}>
                <span>{l.d}<br /><span style={{ color: MUTED, fontSize: 10 }}>{l.q} ea &times; ${l.r}</span></span><span>{money(l.q * l.r)}</span>
            </div>
        ))}
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 13.5 }}><span>Total incl GST</span><span>{money(SAMPLE_TOTALS.total)}</span></div>
        <div style={{ background: '#FBF3EC', border: `1px solid ${COPPER}`, borderRadius: 6, padding: '6px 8px', fontSize: 11.5 }}>Deposit due on acceptance: <b>{money(SAMPLE_TOTALS.total * 0.2)}</b></div>
        <div style={{ display: 'flex', gap: 6, fontSize: 11, alignItems: 'center' }}><span style={{ width: 13, height: 13, border: `1.5px solid ${INK}`, borderRadius: 3 }} />I agree to the terms of this quote</div>
        <div style={{ background: INK, color: '#fff', borderRadius: 6, textAlign: 'center', padding: '9px 0', fontWeight: 700, fontSize: 13 }}>Accept quote</div>
        <div style={{ fontSize: 10, color: MUTED, textAlign: 'center', marginTop: 'auto' }}>No app. No login. Opens on any phone.</div>
    </div>
);
