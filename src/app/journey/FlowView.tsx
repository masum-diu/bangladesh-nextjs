// Form UI matching jano_bangladesh fields, keeping existing bmk-form card design.
/* eslint-disable @next/next/no-img-element, @typescript-eslint/no-explicit-any */
import React from 'react';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function FlowView({ v }: { v: any }) {
  return (
    <>
      <div className="bmk-form" style={{ fontFamily: "'Anek Bangla',system-ui,sans-serif", color: `${v.ink}`, background: `${v.card}`, borderRadius: "28px", boxSizing: "border-box", width: "100%", maxWidth: "600px", boxShadow: "0 30px 80px rgba(4,41,31,.22)", overflow: "hidden" }}>

      <div className="bmk-steps" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", borderBottom: `1px solid ${v.line}` }}>
      {(v.steps).map((st: any, $index: number) => (<React.Fragment key={$index}>
      <div className="bmk-step" aria-current={st.cur} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px clamp(12px,3vw,20px)", borderBottom: `3px solid ${st.bar}`, color: `${st.col}` }}>
      <span className="bmk-step-dot" aria-hidden="true" style={{ flex: "none", width: "30px", height: "30px", borderRadius: "50%", display: "grid", placeItems: "center", fontSize: "15px", fontWeight: "800", background: `${st.dotBg}`, color: `${st.dotFg}` }}>{st.mark}</span>
      <span className="bmk-step-label" style={{ fontSize: "clamp(14px,1.6vw,17px)", fontWeight: "600", lineHeight: "1.1" }}>{st.label}</span>
      </div>
      </React.Fragment>))}
      </div>

      <div style={{ padding: "clamp(16px,2.6vw,22px) clamp(18px,3vw,26px)" }}>

      {v.s0 && (<>
      <h3 style={{ margin: "0 0 4px", fontSize: "clamp(24px,2.4vw,30px)", fontWeight: "800", lineHeight: "1.1" }}>আপনার পরিচয়</h3>
      <p style={{ margin: "0 0 14px", fontSize: "15px", opacity: ".7" }}>শুরুতে কয়েকটি তথ্য দিন। বাংলাদেশের মোবাইল নম্বর লাগবে।<span style={{ color: `${v.accent}`, fontWeight: "800" }}>*</span></p>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>নাম
      <input type="text" autoComplete="name" maxLength={80} placeholder="আপনার নাম" value={v.name} onChange={v.setName} disabled={v.busy} style={{ font: "inherit", fontSize: "18px", fontWeight: "400", minHeight: "44px", padding: "0 14px", borderRadius: "12px", border: `2px solid ${v.line}`, background: "transparent", color: `${v.ink}`, boxSizing: "border-box", width: "100%" }} />
      </label>
      <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "15px", fontWeight: "600" }}>জেলা
      <select value={v.district} onChange={v.setDistrict} disabled={v.busy || v.loadingMeta} style={{ font: "inherit", fontSize: "18px", fontWeight: "400", minHeight: "44px", padding: "0 14px", borderRadius: "12px", border: `2px solid ${v.line}`, background: "transparent", color: `${v.ink}`, boxSizing: "border-box", width: "100%" }}>
      <option value="">{v.loadingMeta ? 'জেলা লোড হচ্ছে…' : 'জেলা বেছে নিন'}</option>
      {(v.districtOptions || []).map((d: string) => (<option key={d} value={d}>{d}</option>))}
      </select>
      </label>
      <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "15px", fontWeight: "600" }}>মোবাইল নম্বর
      <span style={{ display: "flex", alignItems: "stretch", borderRadius: "14px", border: `2px solid ${v.line}`, overflow: "hidden" }}>
      <span style={{ display: "grid", placeItems: "center", padding: "0 14px", fontSize: "18px", fontWeight: "600", background: `${v.tint}` }}>+৮৮</span>
      <input type="tel" inputMode="numeric" autoComplete="tel-national" value={v.phone} onChange={v.setPhone} placeholder="০১XXXXXXXXX" disabled={v.busy} style={{ flex: "1", minWidth: "0", font: "inherit", fontSize: "20px", fontWeight: "400", letterSpacing: "1px", minHeight: "44px", padding: "0 14px", border: "0", background: "transparent", color: `${v.ink}` }} />
      </span>
      <span style={{ fontSize: "14px", fontWeight: "400", opacity: ".7" }}>পরের ধাপে এই নম্বরে একটি কোড যাবে।</span>
      </label>
      <label style={{ display: "flex", gap: "12px", alignItems: "flex-start", minHeight: "42px", padding: "10px 14px", borderRadius: "12px", background: `${v.tint}`, fontSize: "15px", fontWeight: "600", cursor: "pointer", lineHeight: "1.4" }}>
      <input type="checkbox" checked={v.minor} onChange={v.toggleMinor} disabled={v.busy} style={{ width: "22px", height: "22px", margin: "2px 0 0", flex: "none", accentColor: `${v.accent}` }} />
      আমার বয়স ১৮ বছরের কম। মা-বাবা বা অভিভাবক জানেন এবং অনুমতি দিয়েছেন।
      </label>
      </div>
      </>)}

      {v.s1 && (<>
      <h3 style={{ margin: "0 0 4px", fontSize: "clamp(26px,3vw,34px)", fontWeight: "800", lineHeight: "1.1" }}>নম্বরটি যাচাই করুন</h3>
      <p style={{ margin: "0 0 18px", fontSize: "16px", opacity: ".75" }}>{v.phoneShown} নম্বরে ৬ সংখ্যার কোড পাঠানো হয়েছে।</p>
      <label style={{ position: "relative", display: "block", cursor: "text" }}>
      <span className="sr-label" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>যাচাই কোড</span>
      <span aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "repeat(6,minmax(0,1fr))", gap: "8px" }}>
      {(v.boxes).map((b: any, $index: number) => (<React.Fragment key={$index}><span style={{ height: "62px", borderRadius: "14px", border: `2px solid ${b.bd}`, display: "grid", placeItems: "center", fontSize: "28px", fontWeight: "800" }}>{b.d}</span></React.Fragment>))}
      </span>
      <input type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={v.otp} onChange={v.setOtp} disabled={v.busy} style={{ position: "absolute", inset: "0", width: "100%", height: "100%", opacity: "0.01", fontSize: "16px", border: "0", color: "transparent", background: "transparent" }} />
      </label>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "10px 0 0", fontSize: "14px" }}><span style={{ opacity: ".7" }}>কোড আসেনি?</span><button type="button" onClick={v.resend} disabled={!v.canResend} style={{ font: "inherit", cursor: v.canResend ? "pointer" : "default", border: "0", background: "none", color: `${v.accent}`, fontWeight: "700", fontSize: "15px", minHeight: "40px", opacity: v.canResend ? 1 : .5 }}>{v.resendLabel}</button></div>
      </>)}

      {v.s2 && (<>
      <h3 style={{ margin: "0 0 4px", fontSize: "clamp(26px,3vw,34px)", fontWeight: "800", lineHeight: "1.1" }}>আপনার ভিডিও দিন</h3>
      <p style={{ margin: "0 0 18px", fontSize: "16px", opacity: ".7" }}>বিভাগ ও বিবরণ দিয়ে দুই মিনিটের মধ্যে একটি ভিডিও।</p>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "15px", fontWeight: "600" }}>বিভাগ
      <select value={v.category} onChange={v.setCategory} disabled={v.busy || v.loadingMeta} style={{ font: "inherit", fontSize: "18px", fontWeight: "400", minHeight: "44px", padding: "0 14px", borderRadius: "12px", border: `2px solid ${v.line}`, background: "transparent", color: `${v.ink}`, boxSizing: "border-box", width: "100%" }}>
      <option value="">{v.loadingMeta ? 'বিভাগ লোড হচ্ছে…' : 'বিভাগ বেছে নিন'}</option>
      {(v.categoryOptions || []).map((c: any) => (<option key={c.id} value={c.id}>{c.label}</option>))}
      </select>
      </label>
      <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "15px", fontWeight: "600" }}>শিরোনাম (ঐচ্ছিক)
      <input type="text" maxLength={120} placeholder="ভিডিওর শিরোনাম" value={v.headline} onChange={v.setHeadline} disabled={v.busy} style={{ font: "inherit", fontSize: "18px", fontWeight: "400", minHeight: "44px", padding: "0 14px", borderRadius: "12px", border: `2px solid ${v.line}`, background: "transparent", color: `${v.ink}`, boxSizing: "border-box", width: "100%" }} />
      </label>
      <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "15px", fontWeight: "600" }}>সংক্ষিপ্ত বিবরণ
      <textarea rows={3} placeholder="কয়েক লাইনে লিখুন" value={v.shortDescription} onChange={v.setShortDescription} disabled={v.busy} style={{ font: "inherit", fontSize: "17px", lineHeight: "1.5", padding: "12px 14px", borderRadius: "12px", border: `2px solid ${v.line}`, background: "transparent", color: `${v.ink}`, resize: "vertical", boxSizing: "border-box", width: "100%" }}></textarea>
      </label>
      <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "15px", fontWeight: "600" }}>বিস্তারিত বিবরণ (ঐচ্ছিক)
      <textarea rows={4} placeholder="আরও বিস্তারিত চাইলে লিখুন" value={v.fullDescription} onChange={v.setFullDescription} disabled={v.busy} style={{ font: "inherit", fontSize: "17px", lineHeight: "1.5", padding: "12px 14px", borderRadius: "12px", border: `2px solid ${v.line}`, background: "transparent", color: `${v.ink}`, resize: "vertical", boxSizing: "border-box", width: "100%" }}></textarea>
      </label>

      {v.noFile && (<>
      <label style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "150px", borderRadius: "18px", border: `2px dashed ${v.accent}`, background: `${v.tint}`, cursor: v.busy ? "default" : "pointer", textAlign: "center", padding: "20px", opacity: v.busy ? .6 : 1 }}>
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={v.accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5" /><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" /></svg>
      <strong style={{ fontSize: "20px" }}>ভিডিও বেছে নিন</strong>
      <span style={{ fontSize: "15px", opacity: ".75" }}>MP4 বা MOV · দুই মিনিটের মধ্যে · সর্বোচ্চ ৫০০ এমবি</span>
      <input type="file" accept="video/mp4,video/quicktime,.mp4,.mov" onChange={v.setFile} disabled={v.busy} style={{ position: "absolute", inset: "0", opacity: "0", cursor: "pointer" }} />
      </label>
      </>)}

      {v.hasFile && (<>
      <div style={{ borderRadius: "20px", overflow: "hidden", border: `2px solid ${v.line}` }}>
      {v.showVideo && (<><video src={v.previewUrl} controls playsInline style={{ display: "block", width: "100%", maxHeight: "300px", background: "#000" }}></video></>)}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", padding: "12px 16px" }}>
      <span style={{ fontSize: "15px", fontWeight: "600", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{v.fileName}</span>
      <button type="button" onClick={v.clearFile} disabled={v.busy} style={{ font: "inherit", cursor: "pointer", flex: "none", minHeight: "44px", padding: "0 16px", borderRadius: "12px", border: `2px solid ${v.line}`, background: "transparent", color: `${v.ink}`, fontWeight: "600" }}>বদলান</button>
      </div>
      </div>
      </>)}

      {v.showProgress && (<>
      <div style={{ marginTop: "4px" }}>
      <div style={{ height: "8px", borderRadius: "99px", background: `${v.tint}`, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${v.progress}%`, background: `${v.accent}`, transition: "width .2s ease" }}></div>
      </div>
      <p style={{ margin: "8px 0 0", fontSize: "13px", opacity: ".7" }}>আপলোড: {v.progressLabel}</p>
      </div>
      </>)}

      <label style={{ display: "flex", gap: "12px", alignItems: "flex-start", marginTop: "4px", fontSize: "15px", lineHeight: "1.45", cursor: "pointer" }}>
      <input type="checkbox" checked={v.terms} onChange={v.toggleTerms} disabled={v.busy} style={{ width: "22px", height: "22px", margin: "2px 0 0", flex: "none", accentColor: `${v.accent}` }} />
      নিয়ম ও শর্তগুলো পড়েছি, মেনে নিচ্ছি।
      </label>
      </div>
      </>)}

      {v.s3 && (<>
      <div role="status" style={{ textAlign: "center", padding: "8px 0 4px" }}>
      <div aria-hidden="true" style={{ width: "88px", height: "88px", margin: "0 auto 18px", borderRadius: "50%", background: `${v.accent}`, display: "grid", placeItems: "center" }}><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></div>
      <h3 style={{ margin: "0", fontSize: "clamp(28px,3.4vw,38px)", fontWeight: "800" }}>ধন্যবাদ, {v.firstName}!</h3>
      <p style={{ margin: "10px 0 0", fontSize: "17px", opacity: ".8" }}>আপনার ভিডিও জমা হয়েছে। আমাদের দল দেখে নির্বাচন করবে।</p>
      <button type="button" onClick={v.restart} style={{ font: "inherit", cursor: "pointer", marginTop: "20px", minHeight: "52px", padding: "0 24px", borderRadius: "14px", border: `2px solid ${v.line}`, background: "transparent", color: `${v.ink}`, fontWeight: "700" }}>আরেকটি ভিডিও দিন</button>
      </div>
      </>)}

      {v.err && (<><p role="alert" style={{ display: "flex", gap: "8px", alignItems: "center", margin: "16px 0 0", padding: "12px 14px", borderRadius: "12px", background: "#FDECEE", color: "#A3142A", fontSize: "15px", fontWeight: "600" }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v6M12 16.5v.5" /></svg>{v.errText}</p></>)}

      {v.showNav && (<>
      <div style={{ display: "flex", gap: "10px", alignItems: "center", marginTop: "16px" }}>
      {v.canBack && (<><button type="button" onClick={v.back} disabled={v.busy} style={{ font: "inherit", cursor: "pointer", minHeight: "52px", padding: "0 18px", borderRadius: "14px", border: `2px solid ${v.line}`, background: "transparent", color: `${v.ink}`, fontWeight: "700", fontSize: "17px" }}>পেছনে</button></>)}
      <button type="button" onClick={v.next} disabled={v.nextDisabled} style={{ font: "inherit", cursor: v.nextDisabled ? "default" : "pointer", flex: "1", minHeight: "50px", border: "0", borderRadius: "14px", background: `${v.accent}`, color: "#FFFFFF", fontSize: "20px", fontWeight: "800", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", opacity: v.nextDisabled ? .75 : 1 }}>{v.nextLabel}{!v.busy && (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>)}</button>
      </div>
      </>)}

      </div>
      </div>
    </>
  );
}
