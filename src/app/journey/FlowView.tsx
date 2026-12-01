// Generated from the original HTML export's form template. Edit freely.
/* eslint-disable @next/next/no-img-element, @typescript-eslint/no-explicit-any */
import React from 'react';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function FlowView({ v }: { v: any }) {
  return (
    <>
      
      <div style={{ fontFamily: "'Anek Bangla',system-ui,sans-serif", color: `${v.ink}`, background: `${v.card}`, borderRadius: "28px", boxSizing: "border-box", width: "100%", maxWidth: "600px", boxShadow: "0 30px 80px rgba(4,41,31,.22)", overflow: "hidden" }}>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", borderBottom: `1px solid ${v.line}` }}>
      {(v.steps).map((st: any, $index: number) => (<React.Fragment key={$index}>
      <div aria-current={st.cur} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px clamp(12px,3vw,20px)", borderBottom: `3px solid ${st.bar}`, color: `${st.col}` }}>
      <span aria-hidden="true" style={{ flex: "none", width: "30px", height: "30px", borderRadius: "50%", display: "grid", placeItems: "center", fontSize: "15px", fontWeight: "800", background: `${st.dotBg}`, color: `${st.dotFg}` }}>{st.mark}</span>
      <span style={{ fontSize: "clamp(14px,1.6vw,17px)", fontWeight: "600", lineHeight: "1.1" }}>{st.label}</span>
      </div>
      </React.Fragment>))}
      </div>
      
      <div style={{ padding: "clamp(16px,2.6vw,22px) clamp(18px,3vw,26px)" }}>
      
      {v.s0 && (<>
      <h3 style={{ margin: "0 0 4px", fontSize: "clamp(24px,2.4vw,30px)", fontWeight: "800", lineHeight: "1.1" }}>আপনার পরিচয়</h3>
      <p style={{ margin: "0 0 14px", fontSize: "15px", opacity: ".7" }}>শুরুতে কয়েকটি তথ্য দিন। বাংলাদেশের মোবাইল নম্বর লাগবে।<span style={{ color: `${v.accent}`, fontWeight: "800" }}>*</span></p>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600" }}>আপনার নাম
      <input type="text" autoComplete="name" value={v.name} onChange={v.setName} style={{ font: "inherit", fontSize: "18px", fontWeight: "400", minHeight: "44px", padding: "0 14px", borderRadius: "12px", border: `2px solid ${v.line}`, background: "transparent", color: `${v.ink}`, boxSizing: "border-box", width: "100%" }} />
      </label>
      <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "15px", fontWeight: "600" }}>বর্তমান জেলা
      <input type="text" list="bmk-districts" value={v.district} onChange={v.setDistrict} placeholder="লিখতে শুরু করুন, যেমন: ঢাকা" style={{ font: "inherit", fontSize: "18px", fontWeight: "400", minHeight: "44px", padding: "0 14px", borderRadius: "12px", border: `2px solid ${v.line}`, background: "transparent", color: `${v.ink}`, boxSizing: "border-box", width: "100%" }} />
      <datalist id="bmk-districts">{(v.districts).map((d: any, $index: number) => (<React.Fragment key={$index}><option value={d}></option></React.Fragment>))}</datalist>
      </label>
      <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "15px", fontWeight: "600" }}>মোবাইল নম্বর
      <span style={{ display: "flex", alignItems: "stretch", borderRadius: "14px", border: `2px solid ${v.line}`, overflow: "hidden" }}>
      <span style={{ display: "grid", placeItems: "center", padding: "0 14px", fontSize: "18px", fontWeight: "600", background: `${v.tint}` }}>+৮৮</span>
      <input type="tel" inputMode="numeric" autoComplete="tel-national" value={v.phone} onChange={v.setPhone} placeholder="০১XXXXXXXXX" style={{ flex: "1", minWidth: "0", font: "inherit", fontSize: "20px", fontWeight: "400", letterSpacing: "1px", minHeight: "44px", padding: "0 14px", border: "0", background: "transparent", color: `${v.ink}` }} />
      </span>
      <span style={{ fontSize: "14px", fontWeight: "400", opacity: ".7" }}>পরের ধাপে এই নম্বরে একটি কোড যাবে।</span>
      </label>
      <label style={{ display: "flex", gap: "12px", alignItems: "center", minHeight: "42px", padding: "0 14px", borderRadius: "12px", background: `${v.tint}`, fontSize: "15px", fontWeight: "600", cursor: "pointer" }}><input type="checkbox" checked={v.guardian} onChange={v.toggleGuardian} style={{ width: "22px", height: "22px", margin: "0", accentColor: `${v.accent}` }} />আমি শিশুর পক্ষে অভিভাবক হিসেবে জমা দিচ্ছি</label>
      {v.guardian && (<>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "12px" }}>
      <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "15px", fontWeight: "600" }}>শিশুর নাম<input type="text" value={v.childName} onChange={v.setChild} style={{ font: "inherit", fontSize: "18px", fontWeight: "400", minHeight: "44px", padding: "0 14px", borderRadius: "12px", border: `2px solid ${v.line}`, background: "transparent", color: `${v.ink}`, boxSizing: "border-box", width: "100%" }} /></label>
      <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "15px", fontWeight: "600" }}>বয়স<input type="text" inputMode="numeric" value={v.childAge} onChange={v.setAge} style={{ font: "inherit", fontSize: "18px", fontWeight: "400", minHeight: "44px", padding: "0 14px", borderRadius: "12px", border: `2px solid ${v.line}`, background: "transparent", color: `${v.ink}`, boxSizing: "border-box", width: "100%" }} /></label>
      </div>
      </>)}
      <p style={{ display: "flex", gap: "8px", alignItems: "center", margin: "0", fontSize: "14px", opacity: ".7" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>আপনার তথ্য শুধু এই উদ্যোগের কাজে ব্যবহার হবে।</p>
      <p style={{ margin: "0", fontSize: "13px", opacity: ".75" }}><span style={{ color: `${v.accent}`, fontWeight: "800" }}>*</span>নির্বাচিত হলে জাতীয় পরিচয়পত্র বা জন্মনিবন্ধন সনদ লাগবে।</p>
      </div>
      </>)}
      
      {v.s1 && (<>
      <h3 style={{ margin: "0 0 4px", fontSize: "clamp(26px,3vw,34px)", fontWeight: "800", lineHeight: "1.1" }}>নম্বরটি যাচাই করুন</h3>
      <p style={{ margin: "0 0 18px", fontSize: "16px", opacity: ".75" }}>{v.phoneShown} নম্বরে ৬ সংখ্যার কোড পাঠানো হয়েছে। ডেমোতে যেকোনো ৬টি সংখ্যা দিন।</p>
      <label style={{ position: "relative", display: "block", cursor: "text" }}>
      <span className="sr-label" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>যাচাই কোড</span>
      <span aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "repeat(6,minmax(0,1fr))", gap: "8px" }}>
      {(v.boxes).map((b: any, $index: number) => (<React.Fragment key={$index}><span style={{ height: "62px", borderRadius: "14px", border: `2px solid ${b.bd}`, display: "grid", placeItems: "center", fontSize: "28px", fontWeight: "800" }}>{b.d}</span></React.Fragment>))}
      </span>
      <input type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={v.otp} onChange={v.setOtp} style={{ position: "absolute", inset: "0", width: "100%", height: "100%", opacity: "0.01", fontSize: "16px", border: "0", color: "transparent", background: "transparent" }} />
      </label>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "10px 0 0", fontSize: "14px" }}><span style={{ opacity: ".7" }}>কোড আসেনি?</span><button type="button" onClick={v.resend} style={{ font: "inherit", cursor: "pointer", border: "0", background: "none", color: `${v.accent}`, fontWeight: "700", fontSize: "15px", minHeight: "40px" }}>{v.resendLabel}</button></div>
      </>)}
      
      {v.s2 && (<>
      <h3 style={{ margin: "0 0 4px", fontSize: "clamp(26px,3vw,34px)", fontWeight: "800", lineHeight: "1.1" }}>আপনার উত্তর দিন</h3>
      <p style={{ margin: "0 0 18px", fontSize: "16px", opacity: ".7" }}>{v.greet}যেভাবে খুশি বলুন: ছবি, ভিডিও, লেখা বা ভয়েসে।</p>
      <div role="tablist" aria-label="ফরম্যাট" style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "8px", marginBottom: "18px" }}>
      {(v.fmts).map((f: any, $index: number) => (<React.Fragment key={$index}>
      <button type="button" role="tab" aria-selected={f.sel} onClick={f.pick} style={{ font: "inherit", cursor: "pointer", minHeight: "66px", borderRadius: "14px", border: `2px solid ${f.bd}`, background: `${f.bg}`, color: `${f.fg}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "6px", padding: "8px" }}>
      {f.isPhoto && (<><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 7h4l2-3h6l2 3h4v13H3z" /><circle cx="12" cy="13" r="4" /></svg></>)}
      {f.isVideo && (<><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="6" width="14" height="12" rx="2" /><path d="M16 10l6-3v10l-6-3z" /></svg></>)}
      {f.isText && (<><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20h4L20 8l-4-4L4 16z" /></svg></>)}
      {f.isAudio && (<><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg></>)}
      <span style={{ fontSize: "16px", fontWeight: "700" }}>{f.label}</span>
      </button>
      </React.Fragment>))}
      </div>
      
      {v.isText && (<>
      <label style={{ display: "block", fontSize: "15px", fontWeight: "600", marginBottom: "8px" }} htmlFor="bmk-text">আপনার কাছে বাংলাদেশ মানে...</label>
      <textarea id="bmk-text" rows={6} maxLength={1000} value={v.answerText} onChange={v.setText} placeholder="মায়ের হাতের ভাত, বর্ষার প্রথম বৃষ্টি, নদীর পাড়ের বিকেল..." style={{ font: "inherit", fontSize: "18px", lineHeight: "1.5", padding: "16px", borderRadius: "16px", border: `2px solid ${v.line}`, background: "transparent", color: `${v.ink}`, resize: "vertical", boxSizing: "border-box", width: "100%" }}></textarea>
      <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", marginTop: "8px", fontSize: "14px", opacity: ".7" }}><span>অন্তত ১০ অক্ষর</span><span>{v.count} / ১০০০</span></div>
      </>)}
      
      {v.isFile && (<>
      {v.noFile && (<>
      <label style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "150px", borderRadius: "18px", border: `2px dashed ${v.accent}`, background: `${v.tint}`, cursor: "pointer", textAlign: "center", padding: "20px" }}>
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={v.accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5" /><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" /></svg>
      <strong style={{ fontSize: "20px" }}>{v.pickLabel}</strong>
      <span style={{ fontSize: "15px", opacity: ".75" }}>{v.pickHint}</span>
      <input type="file" accept={v.accept} onChange={v.setFile} style={{ position: "absolute", inset: "0", opacity: "0", cursor: "pointer" }} />
      </label>
      </>)}
      {v.hasFile && (<>
      <div style={{ borderRadius: "20px", overflow: "hidden", border: `2px solid ${v.line}` }}>
      {v.showImg && (<><img src={v.previewUrl} alt="আপনার বেছে নেওয়া ছবির প্রিভিউ" style={{ display: "block", width: "100%", maxHeight: "300px", objectFit: "cover" }} /></>)}
      {v.showVideo && (<><video src={v.previewUrl} controls playsInline onLoadedMetadata={v.checkVideo} style={{ display: "block", width: "100%", maxHeight: "300px", background: "#000" }}></video></>)}
      {v.showAudio && (<><div style={{ padding: "22px 18px 8px" }}><audio src={v.previewUrl} controls style={{ width: "100%" }}></audio></div></>)}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", padding: "12px 16px" }}>
      <span style={{ fontSize: "15px", fontWeight: "600", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{v.fileName}</span>
      <button type="button" onClick={v.clearFile} style={{ font: "inherit", cursor: "pointer", flex: "none", minHeight: "44px", padding: "0 16px", borderRadius: "12px", border: `2px solid ${v.line}`, background: "transparent", color: `${v.ink}`, fontWeight: "600" }}>বদলান</button>
      </div>
      </div>
      </>)}
      </>)}
      <label style={{ display: "flex", gap: "12px", alignItems: "flex-start", marginTop: "16px", fontSize: "15px", lineHeight: "1.45", cursor: "pointer" }}><input type="checkbox" checked={v.consent} onChange={v.toggleConsent} style={{ width: "22px", height: "22px", margin: "2px 0 0", flex: "none", accentColor: `${v.accent}` }} />মডারেশনের পর আমার উত্তর ওয়েবসাইটে প্রকাশে সম্মতি দিচ্ছি।</label>
      <label style={{ display: "flex", gap: "12px", alignItems: "flex-start", marginTop: "10px", fontSize: "15px", lineHeight: "1.45", cursor: "pointer" }}><input type="checkbox" checked={v.reuse} onChange={v.toggleReuse} style={{ width: "22px", height: "22px", margin: "2px 0 0", flex: "none", accentColor: `${v.accent}` }} />টিভি, সামাজিক মাধ্যম ও অনুষ্ঠানে ব্যবহারেও সম্মতি দিচ্ছি (ঐচ্ছিক)।</label>
      </>)}
      
      {v.s3 && (<>
      <div role="status" style={{ textAlign: "center", padding: "8px 0 4px" }}>
      <div aria-hidden="true" style={{ width: "88px", height: "88px", margin: "0 auto 18px", borderRadius: "50%", background: `${v.accent}`, display: "grid", placeItems: "center" }}><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></div>
      <h3 style={{ margin: "0", fontSize: "clamp(28px,3.4vw,38px)", fontWeight: "800" }}>ধন্যবাদ, {v.firstName}!</h3>
      <p style={{ margin: "10px 0 0", fontSize: "17px", opacity: ".8" }}>আপনার উত্তর জমা হয়েছে। রেফারেন্স নম্বরটি রেখে দিন।</p>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", margin: "18px auto 0", padding: "14px 18px", borderRadius: "16px", background: `${v.tint}`, maxWidth: "340px" }}>
      <strong style={{ fontSize: "28px", letterSpacing: "2px" }}>{v.ref}</strong>
      <button type="button" onClick={v.copyRef} style={{ font: "inherit", cursor: "pointer", minHeight: "44px", padding: "0 14px", borderRadius: "12px", border: `2px solid ${v.line}`, background: `${v.card}`, color: `${v.ink}`, fontWeight: "700" }}>{v.copyLabel}</button>
      </div>
      <p style={{ margin: "16px auto 0", maxWidth: "420px", fontSize: "15px", opacity: ".75" }}>আমাদের দল প্রতিটি উত্তর পড়ে দেখবে। নির্বাচিত হলে এই নম্বরে জানানো হবে।</p>
      <button type="button" onClick={v.restart} style={{ font: "inherit", cursor: "pointer", marginTop: "20px", minHeight: "52px", padding: "0 24px", borderRadius: "14px", border: `2px solid ${v.line}`, background: "transparent", color: `${v.ink}`, fontWeight: "700" }}>আরেকটি উত্তর দিন</button>
      </div>
      </>)}
      
      {v.err && (<><p role="alert" style={{ display: "flex", gap: "8px", alignItems: "center", margin: "16px 0 0", padding: "12px 14px", borderRadius: "12px", background: "#FDECEE", color: "#A3142A", fontSize: "15px", fontWeight: "600" }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v6M12 16.5v.5" /></svg>{v.errText}</p></>)}
      
      {v.showNav && (<>
      <div style={{ display: "flex", gap: "10px", alignItems: "center", marginTop: "16px" }}>
      {v.canBack && (<><button type="button" onClick={v.back} style={{ font: "inherit", cursor: "pointer", minHeight: "52px", padding: "0 18px", borderRadius: "14px", border: `2px solid ${v.line}`, background: "transparent", color: `${v.ink}`, fontWeight: "700", fontSize: "17px" }}>পেছনে</button></>)}
      <button type="button" onClick={v.next} style={{ font: "inherit", cursor: "pointer", flex: "1", minHeight: "50px", border: "0", borderRadius: "14px", background: `${v.accent}`, color: "#FFFFFF", fontSize: "20px", fontWeight: "800", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>{v.nextLabel}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
      </div>
      <p style={{ margin: "8px 0 0", textAlign: "center", fontSize: "13px", opacity: ".6" }}>ডেমো: কোনো তথ্য কোথাও পাঠানো হয় না</p>
      </>)}
      
      </div>
      </div>
      
    </>
  );
}
