'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import FlowView from './FlowView';

const FORMATS = [
  { label: 'ছবি', short: 'ছবি', accept: 'image/*', pick: 'ছবি বেছে নিন', hint: 'ফোনের গ্যালারি বা ক্যামেরা থেকে একটি ছবি' },
  { label: 'ভিডিও', short: 'ভিডিও', accept: 'video/*', pick: 'ভিডিও বেছে নিন', hint: 'দুই মিনিটের মধ্যে, ফোনে তোলা হলেই চলবে' },
  { label: 'লেখা', short: 'লেখা', accept: '', pick: '', hint: '' },
  { label: 'ভয়েস', short: 'ভয়েস', accept: 'audio/*', pick: 'ভয়েস বেছে নিন', hint: 'দুই মিনিটের মধ্যে রেকর্ড করা ভয়েস' },
];

const DISTRICTS =
  'ঢাকা,গাজীপুর,নারায়ণগঞ্জ,নরসিংদী,মুন্সিগঞ্জ,মানিকগঞ্জ,টাঙ্গাইল,কিশোরগঞ্জ,ফরিদপুর,গোপালগঞ্জ,মাদারীপুর,রাজবাড়ী,শরীয়তপুর,চট্টগ্রাম,কক্সবাজার,কুমিল্লা,ব্রাহ্মণবাড়িয়া,চাঁদপুর,নোয়াখালী,ফেনী,লক্ষ্মীপুর,খাগড়াছড়ি,রাঙ্গামাটি,বান্দরবান,সিলেট,মৌলভীবাজার,হবিগঞ্জ,সুনামগঞ্জ,রাজশাহী,নাটোর,নওগাঁ,চাঁপাইনবাবগঞ্জ,পাবনা,সিরাজগঞ্জ,বগুড়া,জয়পুরহাট,খুলনা,বাগেরহাট,সাতক্ষীরা,যশোর,নড়াইল,মাগুরা,ঝিনাইদহ,কুষ্টিয়া,চুয়াডাঙ্গা,মেহেরপুর,বরিশাল,ভোলা,পটুয়াখালী,পিরোজপুর,বরগুনা,ঝালকাঠি,রংপুর,দিনাজপুর,গাইবান্ধা,কুড়িগ্রাম,লালমনিরহাট,নীলফামারী,পঞ্চগড়,ঠাকুরগাঁও,ময়মনসিংহ,জামালপুর,শেরপুর,নেত্রকোণা'.split(',');

const BN = '০১২৩৪৫৬৭৮৯';
const bn = (n: number | string) => String(n).replace(/[0-9]/g, (c) => BN[+c]);
const latin = (s: string) => String(s).replace(/[০-৯]/g, (c) => String(BN.indexOf(c)));
const digits = (n: number) => (v: string) => latin(v).replace(/[^0-9]/g, '').slice(0, n);

type FileInfo = { name: string; size: number } | null;

const INIT = {
  step: 0, fmt: 0, text: '', file: null as FileInfo, url: '', name: '', district: '', phone: '',
  guardian: false, childName: '', childAge: '', otp: '', consent: true, reuse: false,
  err: '', ref: '', copied: false, wait: 0,
};

const ACCENT = '#F42A41', INK = '#0E1F19', CARD = '#FFFFFF', LINE = '#D6E0DB';

export default function Flow({ onDone }: { onDone?: () => void }) {
  const [s, setS] = useState(INIT);
  const sRef = useRef(s);
  sRef.current = s;
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const patch = useCallback((o: Partial<typeof INIT>) => setS((p) => ({ ...p, ...o })), []);
  const dropUrl = () => {
    const u = sRef.current.url;
    if (u) { try { URL.revokeObjectURL(u); } catch { /* ignore */ } }
  };
  const stopTimer = () => { if (timer.current) clearInterval(timer.current); };
  const startWait = () => {
    stopTimer();
    patch({ wait: 30 });
    timer.current = setInterval(() => {
      setS((p) => {
        const w = Math.max(0, p.wait - 1);
        if (w <= 0) stopTimer();
        return { ...p, wait: w };
      });
    }, 1000);
  };
  useEffect(() => () => { stopTimer(); dropUrl(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const next = () => {
    const st = sRef.current;
    if (st.step === 0) {
      if (!st.name.trim()) return patch({ err: 'আপনার নাম লিখুন।' });
      if (!st.district.trim()) return patch({ err: 'আপনার জেলা লিখুন।' });
      if (!/^01[3-9][0-9]{8}$/.test(st.phone)) return patch({ err: '০১ দিয়ে শুরু ১১ সংখ্যার মোবাইল নম্বর দিন।' });
      if (st.guardian && (!st.childName.trim() || !st.childAge)) return patch({ err: 'শিশুর নাম ও বয়স দিন।' });
      startWait();
      return patch({ step: 1, err: '', otp: '' });
    }
    if (st.step === 1) {
      if (st.otp.length !== 6) return patch({ err: '৬ সংখ্যার কোডটি দিন।' });
      stopTimer();
      return patch({ step: 2, err: '' });
    }
    if (st.step === 2) {
      if (st.fmt === 2 && st.text.trim().length < 10) return patch({ err: 'অন্তত কয়েকটি শব্দ লিখুন।' });
      if (st.fmt !== 2 && !st.file) return patch({ err: FORMATS[st.fmt].pick + '।' });
      if (st.err) return;
      if (!st.consent) return patch({ err: 'জমা দিতে প্রকাশের সম্মতি প্রয়োজন।' });
      stopTimer();
      patch({ step: 3, err: '', ref: 'BMK-' + String(Math.floor(100000 + Math.random() * 900000)) });
      onDone?.();
    }
  };

  const text = (k: keyof typeof INIT, fn?: (v: string) => string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    patch({ err: '', [k]: fn ? fn(e.target.value) : e.target.value } as Partial<typeof INIT>);

  const h = {
    setText: text('text', (v) => v.slice(0, 1000)),
    setName: text('name'), setDistrict: text('district'), setChild: text('childName'),
    setAge: text('childAge', digits(2)), setPhone: text('phone', digits(11)), setOtp: text('otp', digits(6)),
    setFile: (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      dropUrl();
      let url = '';
      try { url = URL.createObjectURL(f); } catch { /* ignore */ }
      patch({ file: { name: f.name, size: f.size }, url, err: '' });
    },
    clearFile: () => { dropUrl(); patch({ file: null, url: '' }); },
    checkVideo: (e: React.SyntheticEvent<HTMLVideoElement>) => {
      const d = e.currentTarget.duration;
      if (d && d > 125) patch({ err: 'ভিডিওটি ' + bn(Math.round(d)) + ' সেকেন্ডের। দুই মিনিটের মধ্যে রাখুন।' });
    },
    toggleGuardian: () => patch({ guardian: !sRef.current.guardian }),
    toggleConsent: () => patch({ consent: !sRef.current.consent, err: '' }),
    toggleReuse: () => patch({ reuse: !sRef.current.reuse }),
    back: () => patch({ step: sRef.current.step === 2 ? 0 : Math.max(0, sRef.current.step - 1), err: '' }),
    goAnswer: () => patch({ step: 0, err: '' }),
    resend: () => { if (sRef.current.wait > 0) return; startWait(); },
    copyRef: () => { try { navigator.clipboard.writeText(sRef.current.ref); } catch { /* ignore */ } patch({ copied: true }); },
    restart: () => { dropUrl(); patch({ step: 2, text: '', file: null, url: '', err: '', copied: false }); },
    next,
  };

  const f = FORMATS[s.fmt];
  const tint = 'rgba(127,140,134,.10)';
  const labels = ['পরিচয়', 'যাচাই', 'উত্তর'];
  const v: Record<string, unknown> = {
    accent: ACCENT, ink: INK, card: CARD, line: LINE, tint,
    steps: labels.map((l, i) => {
      const done = s.step > i, cur = s.step === i;
      return {
        label: l, cur: cur ? 'step' : 'false', mark: done ? '✓' : bn(i + 1),
        bar: done || cur ? ACCENT : 'transparent', col: done || cur ? INK : 'rgba(127,140,134,.9)',
        dotBg: done || cur ? ACCENT : 'rgba(127,140,134,.18)', dotFg: done || cur ? '#FFFFFF' : INK,
      };
    }),
    fmts: FORMATS.map((x, i) => {
      const on = i === s.fmt;
      return {
        label: x.label, sel: on ? 'true' : 'false',
        pick: () => {
          const cur = sRef.current;
          if (i !== cur.fmt) dropUrl();
          patch({ fmt: i, err: '', file: i === cur.fmt ? cur.file : null, url: i === cur.fmt ? cur.url : '' });
        },
        bd: on ? ACCENT : LINE, bg: on ? ACCENT : 'transparent', fg: on ? '#FFFFFF' : INK,
        isPhoto: i === 0, isVideo: i === 1, isText: i === 2, isAudio: i === 3,
      };
    }),
    isText: s.fmt === 2, isFile: s.fmt !== 2, noFile: !s.file, hasFile: !!s.file,
    accept: f.accept, pickLabel: f.pick, pickHint: f.hint,
    showImg: s.fmt === 0 && !!s.url, showVideo: s.fmt === 1 && !!s.url, showAudio: s.fmt === 3 && !!s.url,
    previewUrl: s.url, fileName: s.file ? s.file.name : '',
    answerText: s.text, count: bn(s.text.length),
    name: s.name, district: s.district, phone: s.phone, guardian: s.guardian, childName: s.childName, childAge: s.childAge,
    districts: DISTRICTS, otp: s.otp,
    boxes: [0, 1, 2, 3, 4, 5].map((i) => {
      const d = s.otp[i];
      return { d: d ? bn(d) : '', bd: i === s.otp.length || (i === 5 && s.otp.length === 6) ? ACCENT : LINE };
    }),
    resendLabel: s.wait > 0 ? bn(s.wait) + ' সেকেন্ড পর আবার পাঠান' : 'আবার পাঠান',
    phoneShown: bn(s.phone), fmtShort: f.short,
    who: s.guardian && s.childName ? s.childName + ' (অভিভাবক: ' + s.name + ')' : s.name + ', ' + s.district,
    answerShown: s.fmt === 2 ? s.text : s.file ? s.file.name : '',
    consent: s.consent, reuse: s.reuse,
    firstName: (s.guardian && s.childName ? s.childName : s.name).split(' ')[0] || '',
    ref: s.ref, copyLabel: s.copied ? 'কপি হয়েছে' : 'কপি',
    err: !!s.err, errText: s.err,
    showNav: s.step < 3, canBack: s.step > 0,
    nextLabel: s.step === 0 ? 'কোড পাঠান' : s.step === 1 ? 'যাচাই করুন' : 'জমা দিন',
    greet: s.name.trim() ? s.name.trim().split(' ')[0] + ', ' : '',
    ...h,
  };
  for (let i = 0; i < 4; i++) v['s' + i] = s.step === i;

  return <FlowView v={v} />;
}
