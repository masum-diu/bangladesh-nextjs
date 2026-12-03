'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import FlowView from './FlowView';
import { categoriesApi, type Category } from '@/lib/api/categories';
import { clientsApi, type PublicClient } from '@/lib/api/clients';
import { contentsApi } from '@/lib/api/contents';
import { districtsApi, type District } from '@/lib/api/districts';
import { clientSession } from '@/lib/client-session';

const BN = '০১২৩৪৫৬৭৮৯';
const bn = (n: number | string) => String(n).replace(/[0-9]/g, (c) => BN[+c]);
const toEn = (s: string) => String(s).replace(/[০-৯]/g, (c) => String(BN.indexOf(c)));

const MAX_MB = 500;
const MAX_SEC = 120;

function normPhone(raw: string) {
  let p = toEn(raw).replace(/[\s-]/g, '');
  if (p.startsWith('+880')) p = '0' + p.slice(4);
  else if (p.startsWith('880')) p = '0' + p.slice(3);
  return p.replace(/[^\d]/g, '').slice(0, 11);
}

function validPhone(p: string) {
  return /^01[3-9]\d{8}$/.test(p);
}

function getDuration(file: File): Promise<number | null> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const v = document.createElement('video');
    v.preload = 'metadata';
    v.onloadedmetadata = () => {
      const d = v.duration;
      URL.revokeObjectURL(url);
      resolve(Number.isFinite(d) ? d : null);
    };
    v.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(null);
    };
    v.src = url;
  });
}

const ACCENT = '#F42A41';
const INK = '#0E1F19';
const CARD = '#FFFFFF';
const LINE = '#D6E0DB';

type FileInfo = { name: string; size: number; file: File } | null;

type State = {
  step: number;
  name: string;
  district: string;
  phone: string;
  minor: boolean;
  otp: string;
  otpExpiresAt: string | null;
  category: string;
  headline: string;
  shortDescription: string;
  fullDescription: string;
  file: FileInfo;
  url: string;
  terms: boolean;
  err: string;
  busy: boolean;
  progress: number | null;
  wait: number;
};

const INIT: State = {
  step: 0,
  name: '',
  district: '',
  phone: '',
  minor: false,
  otp: '',
  otpExpiresAt: null,
  category: '',
  headline: '',
  shortDescription: '',
  fullDescription: '',
  file: null,
  url: '',
  terms: false,
  err: '',
  busy: false,
  progress: null,
  wait: 0,
};

export default function Flow({ onDone }: { onDone?: () => void }) {
  const [s, setS] = useState(INIT);
  const sRef = useRef(s);
  sRef.current = s;
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const [districts, setDistricts] = useState<District[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingMeta, setLoadingMeta] = useState(true);

  const patch = useCallback((o: Partial<State>) => setS((p) => ({ ...p, ...o })), []);

  const dropUrl = () => {
    const u = sRef.current.url;
    if (u) {
      try {
        URL.revokeObjectURL(u);
      } catch {
        /* ignore */
      }
    }
  };

  const stopTimer = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  };

  const startWaitFromExpiry = (expiresAt: string | null) => {
    stopTimer();
    if (!expiresAt) {
      patch({ wait: 0 });
      return;
    }
    const tick = () => {
      const rem = Math.max(0, Math.ceil((new Date(expiresAt).getTime() - Date.now()) / 1000));
      setS((p) => ({ ...p, wait: rem }));
      if (rem <= 0) stopTimer();
    };
    tick();
    timer.current = setInterval(tick, 1000);
  };

  useEffect(() => () => {
    stopTimer();
    dropUrl();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [d, c] = await Promise.all([
          districtsApi.listAll(),
          categoriesApi.listAll(),
        ]);
        if (cancelled) return;
        setDistricts(d);
        setCategories(c);
        const session = clientSession.get();
        if (session?.client?.is_verified) {
          setS((p) => ({
            ...p,
            step: 2,
            name: session.form.name || session.client.name,
            district: session.form.district,
            phone: session.form.phone || session.client.mobile_number.replace(/^880/, '0'),
            minor: session.form.consent,
          }));
        }
      } catch {
        /* leave empty; submit will surface errors */
      } finally {
        if (!cancelled) setLoadingMeta(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const persistSession = (client: PublicClient, phone: string, districtLabel: string, name: string, minor: boolean) => {
    clientSession.set({
      client,
      form: {
        name: name.trim() || client.name,
        district: districtLabel,
        phone: phone || client.mobile_number.replace(/^880/, '0'),
        consent: minor,
      },
    });
  };

  const goToUpload = (client: PublicClient) => {
    const st = sRef.current;
    const p = st.phone;
    persistSession(client, p, st.district, st.name, st.minor);
    dropUrl();
    stopTimer();
    patch({
      step: 2,
      otp: '',
      otpExpiresAt: null,
      wait: 0,
      category: '',
      headline: '',
      shortDescription: '',
      fullDescription: '',
      file: null,
      url: '',
      terms: false,
      err: '',
      progress: null,
      busy: false,
    });
  };

  const requestOtp = async (p: string) => {
    const districtId = districtsApi.resolveId(districts, sRef.current.district);
    if (!districtId) throw new Error('জেলা মিলানো যায়নি। আবার চেষ্টা করুন।');
    return clientsApi.sendOtp({
      name: sRef.current.name.trim(),
      district_id: districtId,
      mobile_number: p,
    });
  };

  const next = async () => {
    const st = sRef.current;
    if (st.busy) return;

    if (st.step === 0) {
      const p = normPhone(st.phone);
      if (st.name.trim().length < 2) return patch({ err: 'আপনার নাম লিখুন।' });
      if (!st.district) return patch({ err: 'জেলা বেছে নিন।' });
      if (!validPhone(p)) return patch({ err: 'সঠিক বাংলাদেশি মোবাইল নম্বর দিন (যেমন ০১৭XXXXXXXX)।' });
      patch({ busy: true, err: '', phone: p });
      try {
        const result = await requestOtp(p);
        if (result.alreadyVerified && result.client) {
          goToUpload(result.client);
        } else {
          const expires = result.otpSent ? result.otpExpiresAt : null;
          patch({ step: 1, otp: '', otpExpiresAt: expires, busy: false, err: '' });
          startWaitFromExpiry(expires);
        }
      } catch (err) {
        patch({
          busy: false,
          err: err instanceof Error ? err.message : 'কোড পাঠানো যায়নি।',
        });
      }
      return;
    }

    if (st.step === 1) {
      if (st.wait <= 0 && st.otpExpiresAt) {
        return patch({ err: 'OTP মেয়াদ শেষ হয়েছে। আবার কোড পাঠান।' });
      }
      if (st.otp.length !== 6) return patch({ err: 'ছয় সংখ্যার কোডটি লিখুন।' });
      patch({ busy: true, err: '' });
      try {
        const client = await clientsApi.verifyOtp({
          mobile_number: st.phone,
          otp: st.otp,
        });
        goToUpload(client);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'কোড যাচাই করা যায়নি।';
        if (/expired/i.test(message)) {
          patch({ wait: 0, busy: false, err: 'OTP মেয়াদ শেষ হয়েছে। আবার কোড পাঠান।' });
        } else {
          patch({ busy: false, err: message });
        }
      }
      return;
    }

    if (st.step === 2) {
      if (!st.category) return patch({ err: 'বিভাগ বেছে নিন।' });
      if (st.shortDescription.trim().length < 3) return patch({ err: 'সংক্ষিপ্ত বিবরণ লিখুন।' });
      if (!st.file) return patch({ err: 'একটি ভিডিও বেছে নিন।' });
      if (!st.terms) return patch({ err: 'এগিয়ে যেতে শর্তে সম্মত হন।' });

      const session = clientSession.get();
      if (!session?.client?.id) {
        patch({ err: 'সেশন পাওয়া যায়নি। আবার পরিচয় যাচাই করুন।', step: 0 });
        return;
      }

      const fd = new FormData();
      fd.append('client_id', String(session.client.id));
      fd.append('category_id', st.category);
      if (st.headline.trim()) fd.append('headline', st.headline.trim());
      fd.append('short_description', st.shortDescription.trim());
      if (st.fullDescription.trim()) fd.append('full_description', st.fullDescription.trim());
      fd.append('video', st.file.file);

      patch({ busy: true, err: '', progress: 0 });
      try {
        await contentsApi.upload(fd, {
          onProgress: (percent) => patch({ progress: Math.min(percent, 99) }),
        });
        dropUrl();
        patch({
          step: 3,
          busy: false,
          progress: 100,
          err: '',
          category: '',
          headline: '',
          shortDescription: '',
          fullDescription: '',
          file: null,
          url: '',
          terms: false,
        });
        onDone?.();
      } catch (err) {
        patch({
          busy: false,
          progress: null,
          err: err instanceof Error ? err.message : 'আপলোড ব্যর্থ হয়েছে।',
        });
      }
    }
  };

  const text =
    (k: keyof State, fn?: (v: string) => string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      patch({ err: '', [k]: fn ? fn(e.target.value) : e.target.value } as Partial<State>);

  const h = {
    setName: text('name'),
    setDistrict: text('district'),
    setPhone: (e: React.ChangeEvent<HTMLInputElement>) =>
      patch({ err: '', phone: toEn(e.target.value).replace(/[^\d+]/g, '').slice(0, 14) }),
    setOtp: (e: React.ChangeEvent<HTMLInputElement>) =>
      patch({ err: '', otp: toEn(e.target.value).replace(/\D/g, '').slice(0, 6) }),
    setCategory: text('category'),
    setHeadline: (e: React.ChangeEvent<HTMLInputElement>) =>
      patch({ err: '', headline: e.target.value.slice(0, 120) }),
    setShortDescription: text('shortDescription'),
    setFullDescription: text('fullDescription'),
    toggleMinor: () => patch({ minor: !sRef.current.minor }),
    toggleTerms: () => patch({ terms: !sRef.current.terms, err: '' }),
    setFile: async (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      dropUrl();
      if (!/\.(mp4|mov)$/i.test(f.name) && !['video/mp4', 'video/quicktime'].includes(f.type)) {
        e.target.value = '';
        return patch({ file: null, url: '', err: 'শুধু MP4 বা MOV ফাইল দিন।' });
      }
      if (f.size > MAX_MB * 1024 * 1024) {
        e.target.value = '';
        return patch({
          file: null,
          url: '',
          err: `ফাইলটি ${bn(MAX_MB)} এমবির বেশি। ছোট ভিডিও দিন।`,
        });
      }
      const d = await getDuration(f);
      if (d && d > MAX_SEC + 1) {
        e.target.value = '';
        return patch({ file: null, url: '', err: 'ভিডিওটি ২ মিনিটের বেশি। ছোট করে আবার দিন।' });
      }
      let url = '';
      try {
        url = URL.createObjectURL(f);
      } catch {
        /* ignore */
      }
      patch({ file: { name: f.name, size: f.size, file: f }, url, err: '' });
    },
    clearFile: () => {
      dropUrl();
      patch({ file: null, url: '', err: '' });
    },
    back: () => {
      const st = sRef.current;
      if (st.busy) return;
      if (st.step === 2) return patch({ step: 0, err: '' });
      if (st.step === 1) return patch({ step: 0, err: '' });
      patch({ step: Math.max(0, st.step - 1), err: '' });
    },
    resend: async () => {
      const st = sRef.current;
      if (st.wait > 0 || st.busy) return;
      patch({ busy: true, err: '' });
      try {
        const result = await requestOtp(st.phone);
        if (result.alreadyVerified && result.client) {
          goToUpload(result.client);
        } else {
          const expires = result.otpSent ? result.otpExpiresAt : null;
          patch({ otp: '', otpExpiresAt: expires, busy: false });
          startWaitFromExpiry(expires);
        }
      } catch (err) {
        patch({
          busy: false,
          err: err instanceof Error ? err.message : 'কোড আবার পাঠানো যায়নি।',
        });
      }
    },
    restart: () => {
      clientSession.clear();
      dropUrl();
      stopTimer();
      patch({ ...INIT });
    },
    next,
  };

  const labels = ['পরিচয়', 'যাচাই', 'উত্তর'];
  const v: Record<string, unknown> = {
    accent: ACCENT,
    ink: INK,
    card: CARD,
    line: LINE,
    tint: 'rgba(127,140,134,.10)',
    steps: labels.map((l, i) => {
      const done = s.step > i;
      const cur = s.step === i;
      return {
        label: l,
        cur: cur ? 'step' : 'false',
        mark: done ? '✓' : bn(i + 1),
        bar: done || cur ? ACCENT : 'transparent',
        col: done || cur ? INK : 'rgba(127,140,134,.9)',
        dotBg: done || cur ? ACCENT : 'rgba(127,140,134,.18)',
        dotFg: done || cur ? '#FFFFFF' : INK,
      };
    }),
    districts,
    categories,
    districtOptions: districts.map((d) => d.name_bn || d.name),
    categoryOptions: categories.map((c) => ({ id: String(c.id), label: c.name })),
    loadingMeta,
    name: s.name,
    district: s.district,
    phone: s.phone,
    minor: s.minor,
    otp: s.otp,
    boxes: [0, 1, 2, 3, 4, 5].map((i) => {
      const d = s.otp[i];
      return {
        d: d ? bn(d) : '',
        bd: i === s.otp.length || (i === 5 && s.otp.length === 6) ? ACCENT : LINE,
      };
    }),
    phoneShown: bn(s.phone),
    resendLabel:
      s.wait > 0 ? bn(s.wait) + ' সেকেন্ড পর আবার পাঠান' : 'আবার কোড পাঠান',
    canResend: s.wait <= 0 && !s.busy,
    category: s.category,
    headline: s.headline,
    shortDescription: s.shortDescription,
    fullDescription: s.fullDescription,
    terms: s.terms,
    hasFile: !!s.file,
    noFile: !s.file,
    fileName: s.file ? s.file.name : '',
    previewUrl: s.url,
    showVideo: !!s.url,
    progress: s.progress,
    showProgress: s.progress !== null,
    progressLabel: s.progress !== null ? bn(s.progress) + '%' : '',
    firstName: (s.name.trim().split(' ')[0] || 'বন্ধু'),
    err: !!s.err,
    errText: s.err,
    busy: s.busy,
    showNav: s.step < 3,
    canBack: s.step > 0 && s.step < 3 && !s.busy,
    nextLabel:
      s.busy
        ? s.step === 2
          ? s.progress !== null
            ? 'আপলোড হচ্ছে…'
            : 'অপেক্ষা করুন…'
          : 'অপেক্ষা করুন…'
        : s.step === 0
          ? 'কোড পাঠান'
          : s.step === 1
            ? 'যাচাই করুন'
            : 'জমা দিন',
    nextDisabled: s.busy,
    ...h,
  };
  for (let i = 0; i < 4; i++) v['s' + i] = s.step === i;

  return <FlowView v={v} />;
}
