// Generated from the original HTML export (static page markup). Edit freely.
import React, { memo } from 'react';
import Flow from './Flow';

export type ThemeVars = {
  fg: string; dim: string; dim2: string; line: string; glass: string; halo: string; halo2: string; kk: string; bgs: string; themeLabel: string;
  onToggle: () => void;
};

function Markup({ v }: { v: ThemeVars }) {
  return (
    <div className="jr" id="root" style={{ "--fg": `${v.fg}`, "--dim": `${v.dim}`, "--dim2": `${v.dim2}`, "--line": `${v.line}`, "--glass": `${v.glass}`, "--halo": `${v.halo}`, "--halo2": `${v.halo2}`, "--kk": `${v.kk}`, "--bgs": `${v.bgs}`, "--bg0": `${v.bgs}` } as React.CSSProperties}>
      <canvas className="cv" aria-hidden="true"></canvas><div className="grain"></div><div className="vig"></div>
      <header className="top"><span className="brand">সবার বাংলাদেশ</span><span style={{ display: "flex", alignItems: "center" }}>
        <button type="button" className="tg" onClick={v.onToggle} aria-label={v.themeLabel}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg></button>
        <a href="#flow" className="btn white">ভিডিও দিন</a></span></header>
      <div className="ovs"><div className="ov hero" data-i="0">
        <div className="hdisc" aria-hidden="true"></div>
        <div className="hin"><h1 className="hh">সবার<br />বাংলাদেশ</h1>
          <p className="hs">আপনার কাছে বাংলাদেশ মানে কী?</p>
          <div className="hb"><a href="#flow" className="btn wred">ভিডিও দিন</a><button type="button" className="btn ghost" data-go="1"><span className="play"></span>প্রধানমন্ত্রীর আমন্ত্রণ</button></div></div>
        <div className="orgs hlogos"><span className="org"><img src="/logos/pmo.png" alt="প্রধানমন্ত্রীর কার্যালয়" /><span>প্রধানমন্ত্রীর<br />কার্যালয়</span></span><span className="osep"></span><span className="org"><img src="/logos/ict.png" alt="তথ্য ও যোগাযোগ প্রযুক্তি বিভাগ" /><span>তথ্য ও যোগাযোগ<br />প্রযুক্তি বিভাগ</span></span></div><p className="cue">↓</p></div><div className="ov ch pmv" data-i="1">
          <div className="cine" role="region" aria-label="মাননীয় প্রধানমন্ত্রীর ভিডিও বার্তা">
            <span className="cglow" aria-hidden="true"></span>
            <span className="ctag">ভিডিও বার্তা · ১:৩০</span><span className="cph">পুরো ভিডিও দেখুন</span>
            <button type="button" className="cplay" data-pm="1" aria-label="ভিডিও চালান"><span className="ctri"></span></button>
            <div className="ccap"><p className="kk">মাননীয় প্রধানমন্ত্রীর আমন্ত্রণ</p><p className="cline">সবার বাংলাদেশ গড়তে প্রধানমন্ত্রী জানতে<br />চান,<br />আপনার কাছে বাংলাদেশ মানে কী?</p></div>
            <div className="cbar"><span className="vb-time">০:০০ / ১:৩০</span><span className="vb-track"><span className="vb-fill"></span></span><span className="vb-cc">সাউন্ড অন</span></div>
          </div>
          <p className="clinks"><span>প্রতিটি উত্তর পড়া হবে</span> · <a href="#pm" onClick={(e) => e.preventDefault()}>লিখিত বার্তা পড়ুন</a></p></div><div className="ov ch L" data-i="2"><span className="sr">অনেক ছোট ছবি মিলে শহীদ মিনারের আকার, পেছনে লাল সূর্য</span><div className="bigw">১৯৫২</div><div className="tx"><p className="kk">১৯৫২</p><p className="hl"><span className="pre">বাংলাদেশ মানে</span><span className="w">মায়ের</span> <span className="w">ভাষা।</span> </p><p className="cx">এই ভাষার জন্য প্রাণ দিয়েছিলেন সালাম, বরকত, রফিক, জব্বার।</p></div></div><div className="ov ch R" data-i="3"><span className="sr">অনেক ছোট ছবি মিলে জাতীয় স্মৃতিসৌধের আকার</span><div className="bigw">১৯৭১</div><div className="tx"><p className="kk">১৯৭১</p><p className="hl"><span className="pre">বাংলাদেশ মানে</span><span className="w">স্বাধীনতা।</span> </p><p className="cx">নয় মাসের যুদ্ধ, লাখো শহীদের রক্তে পাওয়া একটা পতাকা।</p></div></div><div className="ov ch L" data-i="4"><span className="sr">অনেক ছোট ছবি মিলে জুলাই স্মৃতিস্তম্ভের আকার, মাঝের উঁচু স্তম্ভটি লাল</span><div className="bigw">জুলাই</div><div className="tx"><p className="kk">২০২৪</p><p className="hl long"><span className="pre">বাংলাদেশ মানে</span><span className="w">সবার</span> <span className="w">সমান</span> <span className="w">অধিকার।</span> </p><p className="cx">জুলাইয়ে আবু সাঈদ, মুগ্ধসহ শত শত তরুণ বুক পেতে দাঁড়িয়েছিলেন। ৩৬ জুলাই দেশ আবার মানুষের হলো।</p></div></div><div className="ov ch R" data-i="5"><span className="sr">অনেক ছোট ছবি মিলে জাতীয় সংসদ ভবনের আকার</span><div className="bigw">২০২৬</div><div className="tx"><p className="kk">২০২৬</p><p className="hl long"><span className="pre">বাংলাদেশ মানে</span><span className="w">নিজের</span> <span className="w">ভোট</span> <span className="w">নিজে দেওয়া।</span> </p><p className="cx">মানুষের ভোটে আবার বসেছে জাতীয় সংসদ।</p></div></div><div className="ov ch L neu" data-i="6"><span className="sr">অনেক ছোট ছবি মিলে বাংলাদেশের মানচিত্র</span><div className="bigw">স্বপ্ন</div><div className="tx"><p className="kk">আগামী</p><p className="hl long"><span className="pre">বাংলাদেশ মানে</span><span className="w">কোটি</span> <span className="w">মানুষের</span> <span className="w">স্বপ্ন।</span> </p><p className="cx">সবার স্বপ্ন মিলেই আগামীর বাংলাদেশ।</p></div></div><div className="ov ch L last" data-i="7"><span className="sr">অনেক ছোট ছবি মিলে একটি বৃত্ত</span><div className="tx"><p className="hl long"><span className="w">আর</span> <span className="w">আপনার</span> <span className="w">কাছে</span> <span className="w">বাংলাদেশ</span> <span className="w">মানে</span> <span className="w">কী?</span> </p><p className="cx">আপনার কথা ছাড়া সবার বাংলাদেশ অসম্পূর্ণ।</p><p className="how">২ মিনিটের একটা ভিডিও পাঠান · ২৪ ডিসেম্বর পর্যন্ত</p><div className="hb endb"><a href="#flow" className="btn red">ভিডিও দিন</a></div><p className="tagl">আমার আগে আমরা</p></div></div></div>
      <nav className="rail" aria-label="অধ্যায়" hidden><button type="button" className="rl" data-go="0">প্রশ্ন</button><button type="button" className="rl" data-go="1">আমন্ত্রণ</button><button type="button" className="rl" data-go="2">১৯৫২</button><button type="button" className="rl" data-go="3">১৯৭১</button><button type="button" className="rl" data-go="4">জুলাই ২০২৪</button><button type="button" className="rl" data-go="5">সংসদ ২০২৬</button><button type="button" className="rl" data-go="6">স্বপ্ন</button><button type="button" className="rl" data-go="7">আপনার পালা</button></nav><div className="prog"><i></i></div>
      <main><section className="sp" id="hero" data-i="0" aria-label="প্রশ্ন"></section><section className="sp" id="pm" data-i="1" aria-label="আমন্ত্রণ"></section><section className="sp" id="c52" data-i="2" aria-label="১৯৫২"></section><section className="sp" id="c71" data-i="3" aria-label="১৯৭১"></section><section className="sp" id="july" data-i="4" aria-label="জুলাই ২০২৪"></section><section className="sp" id="c26" data-i="5" aria-label="সংসদ ২০২৬"></section><section className="sp" id="dream" data-i="6" aria-label="স্বপ্ন"></section><section className="sp" id="you" data-i="7" aria-label="আপনার পালা"></section>
        <section className="guide" aria-label="মনে রাখবেন ও যেভাবে পাঠাবেন"><div className="gw">
          <div className="ghd"><div><h2 className="gh">মোবাইলটা হাতে নিন,<br />মনের কথাটা বলুন</h2></div><p className="gsub">একটা ভিডিওতে বলুন। পাঠাতে লাগবে দুই মিনিট।</p></div>
          <div className="gpan">
            <div className="gbox"><p className="gt">মনে রাখবেন</p><ul className="gg"><li className="gc"><span className="gi" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="24" cy="24" r="16" /><path d="M24 14v12l8 4" /></svg></span><div><b>দুই মিনিট</b><span>ফোনে তোলা হলেই চলবে</span></div></li><li className="gc"><span className="gi" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><rect x="16" y="6" width="16" height="36" rx="4" /><path d="M22 38h4" /></svg></span><div><b>বাংলাদেশের নম্বর</b><span>কোড যাবে এই নম্বরে</span></div></li><li className="gc"><span className="gi" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M18 12v16a6 6 0 1012 0V20" /><path d="M30 14h6v6" /><path d="M12 36l24-24" /></svg></span><div><b>অন্যের মিউজিক নয়</b><span>কাউকে ছোট করেও না</span></div></li><li className="gc"><span className="gi" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><rect x="8" y="12" width="32" height="28" rx="4" /><path d="M8 20h32M16 8v8M32 8v8" /></svg></span><div><b>শেষ ২৪ ডিসেম্বর</b><span>রাত ১১টা ৫৯ পর্যন্ত</span></div></li></ul></div>
            <div className="gbox"><p className="gt">যেভাবে পাঠাবেন</p><ol className="gs"><li><i>১</i><span><b>«ভিডিও দিন»</b> চাপুন</span></li><li><i>২</i><span>নাম, জেলা আর ফোন নম্বর দিন</span></li><li><i>৩</i><span>ফোনে আসা কোডটি লিখুন</span></li><li><i>৪</i><span>ভিডিওটি জমা দিন</span></li></ol></div>
          </div>
          <div className="gfoot"><ul className="gr"><li>একাধিক ভিডিও দেওয়া যাবে, একই ভিডিও বারবার নয়</li><li>আমাদের দল প্রতিটা ভিডিও দেখবে</li><li><a href="#rules" className="grlink">নিয়ম ও শর্তগুলো দেখুন</a></li></ul><a href="#flow" className="btn red gcta">ভিডিও দিন</a></div>
        </div></section>
        <section id="flow" className="flow"><div className="fl">
          <div style={{ flex: "1 1 360px", minWidth: "0" }}><p className="kk" style={{ marginBottom: "12px" }}>এবার আপনার পালা</p><h2 style={{ margin: "0", fontWeight: "800", fontSize: "clamp(40px,5vw,72px)", lineHeight: "1.08" }}>একটা ভিডিওতে বলুন</h2>
            <p style={{ margin: "18px 0 0", fontSize: "17px", lineHeight: "1.7", opacity: ".75" }}>মোবাইলটা হাতে নিন, মনের কথাটা বলে ফেলুন। ভিডিও পাঠান ২৪ ডিসেম্বরের মধ্যে।</p>
            <p className="flow-note">অংশগ্রহণকারীদের মধ্য থেকে নির্বাচিতদের সঙ্গে নতুন বছরের প্রথম দিন কাটাবেন প্রধানমন্ত্রী।</p></div>
          <div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", justifyContent: "center" }}><Flow></Flow></div>
        </div></section>

        <footer className="ft">
          <div className="ft-orgs">
            <span className="org"><img src="/logos/pmo.png" alt="" /><span>প্রধানমন্ত্রীর<br />কার্যালয়</span></span>
            <span className="osep"></span>
            <span className="org"><img src="/logos/ict.png" alt="" /><span>তথ্য ও যোগাযোগ<br />প্রযুক্তি বিভাগ</span></span>
          </div>
          <span className="ft-links">নমুনা ছবি: এআই দিয়ে তৈরি · <a href="#rules">নিয়মাবলি</a> · <a href="#privacy">গোপনীয়তা</a></span>
        </footer>
      </main>
      <div className="pm-modal" data-pmmodal="1" hidden>
        <div className="pm-modal-backdrop" data-pmclose="1"></div>
        <div className="pm-modal-box" role="dialog" aria-modal="true" aria-label="মাননীয় প্রধানমন্ত্রীর ভিডিও বার্তা">
          <button type="button" className="pm-modal-close" data-pmclose="1" aria-label="বন্ধ করুন">×</button>
          <video className="pm-modal-video" data-pmvideo="1" src="/video/pm-video.mp4" controls playsInline preload="metadata"></video>
        </div>
      </div>
      </div>
  );
}
export default memo(Markup);
