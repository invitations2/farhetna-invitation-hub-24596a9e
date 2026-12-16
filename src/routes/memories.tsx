import { useSiteLanguage } from "@/hooks/use-site-language";
import { useState } from "react";
import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/memories.css?raw";

export const Route = createFileRoute("/memories")({
  head: () => ({ meta: [{ title: "ألبوم الذكريات | رُوزا Memories" }, { name: "description", content: "ألبوم ذكريات الفرح: كارت QR على الترابيزات، والضيوف يرفعوا صورهم وفيديوهاتهم وتهانيهم من موبايلهم من غير تطبيق، وكلها توصل للعروسين في ألبوم خاص." }, { property: "og:title", content: "ألبوم ذكريات رُوزا — كل صور فرحك في مكان واحد" }, { property: "og:description", content: "الضيوف يمسحوا الـQR ويرفعوا صورهم وفيديوهاتهم في ثواني، من غير تطبيق ولا تسجيل." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  staticData: { importedDocument: { html: { "dir": "rtl", "lang": "ar" }, body: {  } } },
  component: Index,
});

const ON_OP = "op on items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) border-[1.5px] border-solid border-[#c3a06640] border-(--gold2)! rounded-[16px] [box-shadow:0_10px_22px_-16px_rgba(80,62,30,.7),inset_0_0_0_1px_var(--gold2)] cursor-pointer flex gap-[10px] text-right [color:inherit] [font:inherit]";
const OFF_OP = "op items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) border-[1.5px] border-solid border-[#c3a06640] rounded-[16px] cursor-pointer flex gap-[10px] text-right [color:inherit] [font:inherit]";
const ON_TAB = "on bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--olive) rounded-[30px] text-[#fbf3e3] cursor-pointer text-[14px]! whitespace-nowrap [border:0px] [font:inherit]";
const OFF_TAB = "bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f4eee3] rounded-[30px] text-(--sage2) cursor-pointer text-[14px]! whitespace-nowrap [border:0px] [font:inherit]";

function Index() {
  useSiteLanguage();
  return (
    <>
      <style>{capturedCSS}</style>
      <header className="top bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f7f1e8db] sticky top-0 z-20 [backdrop-filter:blur(10px)] [border-bottom:1px_solid_rgba(195,160,102,0.22)]">
        <div className="in items-center flex h-[60px] justify-between max-w-[1080px]"><a className="bk items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-muted rounded-[30px] [box-shadow:rgba(169,110,122,0.35)_0px_0px_0px_1px_inset] inline-flex text-[14px] font-bold gap-[4px] no-underline" aria-label="رجوع لـ رُوزا" href="/"><span className="text-[16px]">→</span> رُوزا</a><a className="logo font-[family-name:var(--ruq)] text-[26px] leading-none no-underline" href="/">رُوزا<small className="text-(--gold2) block font-[family-name:var(--latin)] text-[12px] tracking-[2px]">MEMORIES</small></a><nav className="text-(--sage2) text-[14.5px] gap-[18px]"><a className="no-underline" href="#how">إزاي بيشتغل</a><a className="no-underline" href="#demo">جرّبي بنفسك</a><a className="no-underline" href="#album">ألبومكم</a><a className="no-underline" href="#price">السعر</a><a className="no-underline" href="/">الدعوات</a></nav><span className="inline-flex items-center gap-[8px]"><button className="lng bg-white rounded-[99px] [box-shadow:rgba(109,55,66,0.3)_0px_0px_0px_1.5px_inset] text-(--olive) cursor-pointer h-[34px] w-[38px] text-[13px] font-bold tracking-[0.04em] [border:0px]" type="button" data-lang-btn="" aria-label="Switch to English" lang="en">EN</button><a className="pill bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--olive) rounded-[30px] text-[14.5px] font-bold no-underline" href="/memories/designs.html">اطلبي</a></span></div>
      </header>
      <ImportedSection />
      <ImportedSection2 />
      <ImportedSectionQR />
      <ImportedSection3 />
      <ImportedSection4 />
      <ImportedSection5 />
      <ImportedSection6 />
      <ImportedSection7 />
      <section className="band [background:linear-gradient(170deg,rgb(90,44,54),rgb(74,38,45))] text-[#f5ead3] text-center">
        <h2 className="text-[#fff4dd] font-[family-name:var(--ruq)] text-[clamp(28px,6vw,40px)] leading-[1.4]">ذكريات فرحكم تستاهل تتجمع</h2>
        <p className="opacity-85">كل صورة صوّرها حد بيحبكم، في مكان واحد.</p>
        <a className="b1 items-center [background:linear-gradient(rgb(216,185,127),rgb(176,138,78))] rounded-[16px] [box-shadow:rgba(74,38,45,0.8)_0px_14px_28px_-14px] inline-flex text-[16.5px] font-bold gap-[8px] justify-center no-underline" href="/memories/designs.html">اطلبي ألبوم الذكريات</a>
      </section>
      <footer className="text-(--mute) text-[13.5px] text-center">ألبوم الذكريات من <a className="font-semibold no-underline" href="/">رُوزا 💌</a> · دعوات زفاف رقمية</footer>
    </>
  );
}

function ImportedSection() {
  return (
    <section className="hero [background:radial-gradient(80%_60%_at_80%_10%,rgb(255,248,238)_0px,transparent_70%),radial-gradient(60%_50%_at_0px_100%,rgb(243,226,218)_0px,transparent_70%)] overflow-hidden relative">
      <div className="in items-center grid gap-[36px] max-w-[1080px] [@media(max-width:860px)]:text-center">
        <div>
          <span className="tag items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fbf3e4] rounded-[30px] [box-shadow:rgba(195,160,102,0.4)_0px_0px_0px_1px_inset] text-(--gold2) text-[13px] gap-[8px]">✨ جديد من رُوزا</span>
          <div className="kick text-(--gold2) font-[family-name:var(--latin)] text-[17px] italic tracking-[4px]">Roza Memories</div>
          <h1 className="text-(--olive) font-[family-name:var(--ruq)] text-[clamp(40px,9vw,64px)] font-bold leading-[1.3]">كل صور فرحكم<br />في <em className="[background:linear-gradient(rgb(214,183,124),rgb(163,125,67))_text] text-transparent not-italic">ألبوم واحد</em></h1>
          <p className="lead text-(--ink) max-w-[520px]">ضيوفك بيصوّروا فرحك من كل زاوية… خلّي كل الصور دي توصلك. كارت QR على الترابيزات، والضيوف يرفعوا صورهم وفيديوهاتهم من موبايلهم من غير تطبيق.</p>
          <ol className="flow text-(--olive) flex font-semibold list-none">
            <li className="items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[99px] [box-shadow:rgba(195,160,102,0.3)_0px_0px_0px_1px_inset] flex gap-[5px] [@media(max-width:700px)]:whitespace-nowrap"><i className="not-italic">📱</i>يمسحوا الكود</li>
            <li className="items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[99px] [box-shadow:rgba(195,160,102,0.3)_0px_0px_0px_1px_inset] flex gap-[5px] [@media(max-width:700px)]:whitespace-nowrap"><i className="not-italic">📸</i>يرفعوا صورهم</li>
            <li className="items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[99px] [box-shadow:rgba(195,160,102,0.3)_0px_0px_0px_1px_inset] flex gap-[5px] [@media(max-width:700px)]:whitespace-nowrap"><i className="not-italic">💌</i>توصلك كلها</li>
          </ol>
          <div className="ctas flex flex-wrap gap-[12px] [@media(max-width:860px)]:items-stretch [@media(max-width:860px)]:flex-col [@media(max-width:860px)]:justify-center [@media(max-width:860px)]:max-w-[420px]">
            <a className="try items-center rounded-[18px] [box-shadow:rgba(74,38,45,0.85)_0px_16px_30px_-14px] flex gap-[12px] min-h-[64px] overflow-hidden text-right no-underline" href="#tryIt">
              <span className="ti bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffff29] rounded-[50%] grid flex-none text-[20px] h-[42px] place-items-center w-[42px]">📱</span>
              <span>
                <b className="block text-[17.5px] leading-[1.4]">جرّبي ألبوم الضيوف مجانًا</b>
                <small className="block text-[14px] leading-normal opacity-90">زي ما ضيوفك هيشوفوه بالظبط</small>
              </span>
              <svg className="fill-none flex-none h-[20px] stroke-current w-[20px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]" viewBox="0 0 24 24">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </a>
            <a className="b2 items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[16px] [box-shadow:rgba(148,86,99,0.6)_0px_0px_0px_1.5px_inset] inline-flex text-[16.5px] font-bold gap-[8px] justify-center no-underline [@media(max-width:860px)]:w-full" href="#price">اطلبي ألبومك · <span className="pr">٣٩٩</span> جنيه</a>
          </div>
          <a className="seeal block text-[14.5px] font-bold underline underline-offset-5 [@media(max-width:860px)]:text-center" href="#album">👰 وشوفي ألبوم العروسين، ده اللي هيوصلك ←</a>
        </div>
        <div className="vis relative [@media(max-width:860px)]:max-w-[380px] [@media(max-width:860px)]:w-full" aria-hidden="true">
          <div className="phone aspect-[9/19] bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#2a171b] rounded-[38px] [box-shadow:rgba(45,25,28,0.55)_0px_30px_50px_-20px] left-[4%] max-w-[250px] absolute top-0 w-[54%]">
            <div className="sc overflow-hidden">
              <div className="mini text-center">
                <div className="r bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fffaf2] rounded-[50%] [box-shadow:rgba(195,160,102,0.6)_0px_0px_0px_1px_inset] text-(--gold2) grid font-[family-name:var(--latin)] text-[15px] font-semibold h-[44px] place-items-center w-[44px]">A&amp;M</div>
                <div className="n text-(--olive) font-[family-name:var(--ruq)] text-[22px] leading-[1.3]">أحمد<b className="font-[family-name:var(--latin)] font-medium">&amp;</b>مريم</div>
                <div className="d text-(--sage2) text-[10px]">الجمعة ١٨ ديسمبر</div>
                <div className="bt [background:linear-gradient(160deg,rgb(138,74,87),rgb(90,44,54))] rounded-[12px] text-[#fffaf0] text-[11.5px] font-bold">📸 شارك صورك وفيديوهاتك</div>
                <div className="g grid gap-[5px] grid-cols-[repeat(2,1fr)]">
                  <i className="aspect-square rounded-[7px] overflow-hidden" style={{ backgroundImage: "url(\"/site-assets/50bfe515b7335f5c.webp\")" }} />
                  <i className="aspect-square rounded-[7px] overflow-hidden" style={{ backgroundImage: "url(\"/site-assets/51c9fe94672a8665.webp\")" }} />
                  <i className="aspect-square rounded-[7px] overflow-hidden" style={{ backgroundImage: "url(\"/site-assets/ee496d4027bb6f8c.webp\")", "--w": "100%" } as CSSProperties} id="upi" />
                  <i className="aspect-square rounded-[7px] overflow-hidden" style={{ backgroundImage: "url(\"/site-assets/7e0ea5d5f97aba30.webp\")" }} />
                </div>
                <div className="ok text-(--sage2) text-[10.5px]">✓ وصلت للعروسين</div>
              </div>
            </div>
          </div>
          <div className="qcard aspect-[3/4.2] max-w-[260px] absolute right-[4%] top-[30px] z-2 [filter:drop-shadow(rgba(80,62,30,0.28)_0px_26px_30px)]">
            <div className="qc items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fffdf8] [box-shadow:rgba(195,160,102,0.4)_0px_0px_0px_1px_inset] flex flex-col h-full overflow-hidden text-center w-full [container-type:inline-size]">
              <svg className="fl a opacity-95 absolute right-[-5%] top-[-3%] w-[46%]" viewBox="0 0 120 120" aria-hidden="true">
                <g fill="none" stroke="#a9b59c" strokeWidth="1.2" strokeLinecap="round">
                  <path d="M120 10C88 18 64 40 52 72" />
                  <path d="M96 20c-4-12 3-20 12-21-1 10-5 17-12 21z" fill="#ecd9dc" />
                  <path d="M76 36c-9-8-8-18-1-24 5 9 5 17 1 24z" fill="#dde2d3" />
                  <path d="M62 56c-12-3-15-12-13-21 9 4 13 12 13 21z" fill="#ecd9dc" />
                </g>
                <circle cx="104" cy="38" r="9" fill="#efd2c8" />
                <circle cx="104" cy="38" r="4" fill="#e1b4a6" />
                <circle cx="84" cy="56" r="5" fill="#ecdcbd" />
              </svg>
              <svg className="fl b bottom-[-6%] left-[-8%] opacity-95 absolute w-[46%]" viewBox="0 0 120 120" aria-hidden="true">
                <g fill="none" stroke="#a9b59c" strokeWidth="1.2" strokeLinecap="round">
                  <path d="M120 10C88 18 64 40 52 72" />
                  <path d="M96 20c-4-12 3-20 12-21-1 10-5 17-12 21z" fill="#ecd9dc" />
                  <path d="M76 36c-9-8-8-18-1-24 5 9 5 17 1 24z" fill="#dde2d3" />
                  <path d="M62 56c-12-3-15-12-13-21 9 4 13 12 13 21z" fill="#ecd9dc" />
                </g>
                <circle cx="104" cy="38" r="9" fill="#efd2c8" />
                <circle cx="104" cy="38" r="4" fill="#e1b4a6" />
                <circle cx="84" cy="56" r="5" fill="#ecdcbd" />
              </svg>
              <div className="ck text-(--gold2) font-[family-name:var(--latin)] text-[clamp(9px,3.4cqw,13px)] italic tracking-[0.18em]">Share the love</div>
              <div className="cn text-(--olive) font-[family-name:var(--ruq)] text-[13cqw] leading-tight">أحمد<b className="font-[family-name:var(--latin)] font-medium">&amp;</b>مريم</div>
              <div className="cs text-(--ink) text-[5.2cqw] leading-[1.6]">صوّروا فرحتنا وشاركونا صوركم 📸</div>
              <div className="qbox aspect-square bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[3cqw] [box-shadow:rgba(195,160,102,0.55)_0px_0px_0px_1px,rgb(251,245,234)_0px_0px_0px_2.4cqw,rgba(195,160,102,0.4)_0px_0px_0px_2.8cqw] w-3/5">
                <svg className="block h-full w-full" viewBox="-0.5 -0.5 30 30" shapeRendering="crispEdges">
                  <path d="M0 0h1v1h-1zM1 0h1v1h-1zM2 0h1v1h-1zM3 0h1v1h-1zM4 0h1v1h-1zM5 0h1v1h-1zM6 0h1v1h-1zM8 0h1v1h-1zM10 0h1v1h-1zM12 0h1v1h-1zM13 0h1v1h-1zM14 0h1v1h-1zM15 0h1v1h-1zM17 0h1v1h-1zM18 0h1v1h-1zM19 0h1v1h-1zM22 0h1v1h-1zM23 0h1v1h-1zM24 0h1v1h-1zM25 0h1v1h-1zM26 0h1v1h-1zM27 0h1v1h-1zM28 0h1v1h-1zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h1v1h-1zM10 1h1v1h-1zM11 1h1v1h-1zM12 1h1v1h-1zM13 1h1v1h-1zM16 1h1v1h-1zM18 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM8 2h1v1h-1zM9 2h1v1h-1zM10 2h1v1h-1zM16 2h1v1h-1zM19 2h1v1h-1zM20 2h1v1h-1zM22 2h1v1h-1zM24 2h1v1h-1zM25 2h1v1h-1zM26 2h1v1h-1zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM6 3h1v1h-1zM8 3h1v1h-1zM9 3h1v1h-1zM10 3h1v1h-1zM12 3h1v1h-1zM14 3h1v1h-1zM15 3h1v1h-1zM17 3h1v1h-1zM22 3h1v1h-1zM24 3h1v1h-1zM25 3h1v1h-1zM26 3h1v1h-1zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM8 4h1v1h-1zM11 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM16 4h1v1h-1zM17 4h1v1h-1zM19 4h1v1h-1zM22 4h1v1h-1zM24 4h1v1h-1zM25 4h1v1h-1zM26 4h1v1h-1zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM10 5h1v1h-1zM11 5h1v1h-1zM13 5h1v1h-1zM15 5h1v1h-1zM16 5h1v1h-1zM17 5h1v1h-1zM19 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h1v1h-1zM1 6h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM23 6h1v1h-1zM24 6h1v1h-1zM25 6h1v1h-1zM26 6h1v1h-1zM27 6h1v1h-1zM28 6h1v1h-1zM10 7h1v1h-1zM12 7h1v1h-1zM15 7h1v1h-1zM16 7h1v1h-1zM17 7h1v1h-1zM18 7h1v1h-1zM0 8h1v1h-1zM1 8h1v1h-1zM2 8h1v1h-1zM3 8h1v1h-1zM6 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM11 8h1v1h-1zM12 8h1v1h-1zM13 8h1v1h-1zM15 8h1v1h-1zM16 8h1v1h-1zM17 8h1v1h-1zM18 8h1v1h-1zM19 8h1v1h-1zM20 8h1v1h-1zM21 8h1v1h-1zM24 8h1v1h-1zM25 8h1v1h-1zM26 8h1v1h-1zM28 8h1v1h-1zM0 9h1v1h-1zM2 9h1v1h-1zM3 9h1v1h-1zM7 9h1v1h-1zM8 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM13 9h1v1h-1zM14 9h1v1h-1zM15 9h1v1h-1zM17 9h1v1h-1zM18 9h1v1h-1zM19 9h1v1h-1zM20 9h1v1h-1zM21 9h1v1h-1zM22 9h1v1h-1zM23 9h1v1h-1zM24 9h1v1h-1zM28 9h1v1h-1zM2 10h1v1h-1zM3 10h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM11 10h1v1h-1zM12 10h1v1h-1zM13 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM21 10h1v1h-1zM23 10h1v1h-1zM26 10h1v1h-1zM27 10h1v1h-1zM0 11h1v1h-1zM2 11h1v1h-1zM3 11h1v1h-1zM4 11h1v1h-1zM9 11h1v1h-1zM10 11h1v1h-1zM15 11h1v1h-1zM18 11h1v1h-1zM19 11h1v1h-1zM21 11h1v1h-1zM22 11h1v1h-1zM24 11h1v1h-1zM28 11h1v1h-1zM0 12h1v1h-1zM1 12h1v1h-1zM3 12h1v1h-1zM4 12h1v1h-1zM5 12h1v1h-1zM6 12h1v1h-1zM9 12h1v1h-1zM10 12h1v1h-1zM12 12h1v1h-1zM14 12h1v1h-1zM17 12h1v1h-1zM19 12h1v1h-1zM25 12h1v1h-1zM26 12h1v1h-1zM1 13h1v1h-1zM2 13h1v1h-1zM5 13h1v1h-1zM11 13h1v1h-1zM12 13h1v1h-1zM14 13h1v1h-1zM15 13h1v1h-1zM16 13h1v1h-1zM19 13h1v1h-1zM21 13h1v1h-1zM22 13h1v1h-1zM26 13h1v1h-1zM27 13h1v1h-1zM28 13h1v1h-1zM2 14h1v1h-1zM3 14h1v1h-1zM5 14h1v1h-1zM6 14h1v1h-1zM7 14h1v1h-1zM11 14h1v1h-1zM13 14h1v1h-1zM18 14h1v1h-1zM19 14h1v1h-1zM21 14h1v1h-1zM22 14h1v1h-1zM24 14h1v1h-1zM26 14h1v1h-1zM27 14h1v1h-1zM28 14h1v1h-1zM3 15h1v1h-1zM7 15h1v1h-1zM8 15h1v1h-1zM9 15h1v1h-1zM11 15h1v1h-1zM14 15h1v1h-1zM15 15h1v1h-1zM16 15h1v1h-1zM19 15h1v1h-1zM20 15h1v1h-1zM21 15h1v1h-1zM24 15h1v1h-1zM27 15h1v1h-1zM1 16h1v1h-1zM2 16h1v1h-1zM3 16h1v1h-1zM6 16h1v1h-1zM8 16h1v1h-1zM12 16h1v1h-1zM14 16h1v1h-1zM15 16h1v1h-1zM21 16h1v1h-1zM24 16h1v1h-1zM25 16h1v1h-1zM27 16h1v1h-1zM1 17h1v1h-1zM2 17h1v1h-1zM3 17h1v1h-1zM4 17h1v1h-1zM5 17h1v1h-1zM7 17h1v1h-1zM8 17h1v1h-1zM10 17h1v1h-1zM14 17h1v1h-1zM15 17h1v1h-1zM17 17h1v1h-1zM20 17h1v1h-1zM23 17h1v1h-1zM25 17h1v1h-1zM26 17h1v1h-1zM27 17h1v1h-1zM0 18h1v1h-1zM2 18h1v1h-1zM5 18h1v1h-1zM6 18h1v1h-1zM8 18h1v1h-1zM9 18h1v1h-1zM10 18h1v1h-1zM13 18h1v1h-1zM14 18h1v1h-1zM15 18h1v1h-1zM16 18h1v1h-1zM17 18h1v1h-1zM22 18h1v1h-1zM23 18h1v1h-1zM24 18h1v1h-1zM26 18h1v1h-1zM2 19h1v1h-1zM3 19h1v1h-1zM5 19h1v1h-1zM7 19h1v1h-1zM8 19h1v1h-1zM9 19h1v1h-1zM11 19h1v1h-1zM13 19h1v1h-1zM14 19h1v1h-1zM16 19h1v1h-1zM17 19h1v1h-1zM18 19h1v1h-1zM19 19h1v1h-1zM22 19h1v1h-1zM23 19h1v1h-1zM26 19h1v1h-1zM1 20h1v1h-1zM2 20h1v1h-1zM4 20h1v1h-1zM5 20h1v1h-1zM6 20h1v1h-1zM10 20h1v1h-1zM13 20h1v1h-1zM14 20h1v1h-1zM16 20h1v1h-1zM17 20h1v1h-1zM18 20h1v1h-1zM20 20h1v1h-1zM21 20h1v1h-1zM22 20h1v1h-1zM23 20h1v1h-1zM24 20h1v1h-1zM25 20h1v1h-1zM26 20h1v1h-1zM8 21h1v1h-1zM9 21h1v1h-1zM16 21h1v1h-1zM17 21h1v1h-1zM18 21h1v1h-1zM20 21h1v1h-1zM24 21h1v1h-1zM25 21h1v1h-1zM26 21h1v1h-1zM27 21h1v1h-1zM28 21h1v1h-1zM0 22h1v1h-1zM1 22h1v1h-1zM2 22h1v1h-1zM3 22h1v1h-1zM4 22h1v1h-1zM5 22h1v1h-1zM6 22h1v1h-1zM9 22h1v1h-1zM10 22h1v1h-1zM14 22h1v1h-1zM17 22h1v1h-1zM18 22h1v1h-1zM19 22h1v1h-1zM20 22h1v1h-1zM22 22h1v1h-1zM24 22h1v1h-1zM25 22h1v1h-1zM27 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM9 23h1v1h-1zM10 23h1v1h-1zM11 23h1v1h-1zM12 23h1v1h-1zM13 23h1v1h-1zM14 23h1v1h-1zM18 23h1v1h-1zM20 23h1v1h-1zM24 23h1v1h-1zM25 23h1v1h-1zM0 24h1v1h-1zM2 24h1v1h-1zM3 24h1v1h-1zM4 24h1v1h-1zM6 24h1v1h-1zM9 24h1v1h-1zM10 24h1v1h-1zM11 24h1v1h-1zM15 24h1v1h-1zM17 24h1v1h-1zM18 24h1v1h-1zM20 24h1v1h-1zM21 24h1v1h-1zM22 24h1v1h-1zM23 24h1v1h-1zM24 24h1v1h-1zM26 24h1v1h-1zM27 24h1v1h-1zM0 25h1v1h-1zM2 25h1v1h-1zM3 25h1v1h-1zM4 25h1v1h-1zM6 25h1v1h-1zM8 25h1v1h-1zM9 25h1v1h-1zM10 25h1v1h-1zM11 25h1v1h-1zM13 25h1v1h-1zM15 25h1v1h-1zM16 25h1v1h-1zM19 25h1v1h-1zM20 25h1v1h-1zM21 25h1v1h-1zM23 25h1v1h-1zM24 25h1v1h-1zM25 25h1v1h-1zM28 25h1v1h-1zM0 26h1v1h-1zM2 26h1v1h-1zM3 26h1v1h-1zM4 26h1v1h-1zM6 26h1v1h-1zM8 26h1v1h-1zM10 26h1v1h-1zM12 26h1v1h-1zM14 26h1v1h-1zM17 26h1v1h-1zM18 26h1v1h-1zM19 26h1v1h-1zM20 26h1v1h-1zM23 26h1v1h-1zM26 26h1v1h-1zM28 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM8 27h1v1h-1zM9 27h1v1h-1zM10 27h1v1h-1zM12 27h1v1h-1zM13 27h1v1h-1zM20 27h1v1h-1zM21 27h1v1h-1zM25 27h1v1h-1zM27 27h1v1h-1zM0 28h1v1h-1zM1 28h1v1h-1zM2 28h1v1h-1zM3 28h1v1h-1zM4 28h1v1h-1zM5 28h1v1h-1zM6 28h1v1h-1zM8 28h1v1h-1zM9 28h1v1h-1zM10 28h1v1h-1zM11 28h1v1h-1zM19 28h1v1h-1zM20 28h1v1h-1zM21 28h1v1h-1zM27 28h1v1h-1z" fill="#4a262d" />
                </svg>
              </div>
              <div className="cl text-(--mute) text-[4cqw]">امسحوا الكود بكاميرا الموبايل</div>
              <div className="cl text-(--mute) text-[4cqw]" style={{ marginTop: "4cqw" }}>🔒 الصور بتوصل للعروسين بس</div>
              <div className="cf text-(--sage2) text-[4.2cqw]">١٨ ديسمبر ٢٠٢٦ · ألبوم ذكريات <b>رُوزا</b></div>
            </div>
          </div>
          <div className="float items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[14px] bottom-[70px] [box-shadow:rgba(80,62,30,0.5)_0px_12px_26px_-14px,rgba(195,160,102,0.3)_0px_0px_0px_1px_inset] flex text-[12.5px] gap-[8px] absolute right-[2%] whitespace-nowrap z-3">🤍 <span>«ألف مبروك يا مريم!»</span></div>
          <div className="float f2 items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[14px] [box-shadow:rgba(80,62,30,0.5)_0px_12px_26px_-14px,rgba(195,160,102,0.3)_0px_0px_0px_1px_inset] flex text-[12.5px] gap-[8px] absolute right-[46%] top-[8px] whitespace-nowrap z-3">📸 <span>+٢٤ صورة جديدة</span></div>
        </div>
      </div>
    </section>
  );
}

function ImportedSection2() {
  return (
    <section className="s" id="how">
      <div className="in max-w-[1080px]">
        <div className="h rv on max-w-[620px]">
          <div className="k text-(--gold2) font-[family-name:var(--latin)] text-[15px] italic tracking-[3px]">How it works</div>
          <h2 className="text-(--olive) font-[family-name:var(--ruq)] leading-[1.35]">بسيطة لأقصى درجة</h2>
          <div className="orn items-center text-(--gold) flex gap-[10px] justify-center">✦</div>
        </div>
        <div className="steps grid [counter-reset:s_0]">
          <div className="st rv on bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[22px] [box-shadow:rgba(90,70,40,0.6)_0px_14px_30px_-24px,rgba(195,160,102,0.25)_0px_0px_0px_1px_inset] relative text-center">
            <span className="num text-[#e8dcc4] font-[family-name:var(--latin)] text-[34px] font-semibold left-[18px] leading-none absolute top-[14px]">1</span>
            <div className="ic [background:radial-gradient(circle_at_35%_30%,rgb(255,255,255),rgb(242,232,214))] rounded-[50%] [box-shadow:rgba(195,160,102,0.5)_0px_0px_0px_1px_inset] grid place-items-center">
              <svg className="fill-none h-[28px] stroke-(--sage2) w-[28px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.6]" viewBox="0 0 24 24">
                <path d="M6 3h12v18l-6-3.5L6 21z" />
                <path d="M9.5 9.5l1.8 1.8 3.3-3.6" />
              </svg>
            </div>
            <h3 className="text-(--olive) text-[18px]">اطلبي ألبومك</h3>
            <p className="text-(--ink) text-[15px]">اختاري التصميم وادفعي بفودافون كاش، ويتفعّل خلال ٢٤ ساعة.</p>
          </div>
          <div className="st rv on bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[22px] [box-shadow:rgba(90,70,40,0.6)_0px_14px_30px_-24px,rgba(195,160,102,0.25)_0px_0px_0px_1px_inset] relative text-center">
            <span className="num text-[#e8dcc4] font-[family-name:var(--latin)] text-[34px] font-semibold left-[18px] leading-none absolute top-[14px]">2</span>
            <div className="ic [background:radial-gradient(circle_at_35%_30%,rgb(255,255,255),rgb(242,232,214))] rounded-[50%] [box-shadow:rgba(195,160,102,0.5)_0px_0px_0px_1px_inset] grid place-items-center">
              <svg className="fill-none h-[28px] stroke-(--sage2) w-[28px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.6]" viewBox="0 0 24 24">
                <rect x="4" y="4" width="6" height="6" rx="1" />
                <rect x="14" y="4" width="6" height="6" rx="1" />
                <rect x="4" y="14" width="6" height="6" rx="1" />
                <path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2" />
              </svg>
            </div>
            <h3 className="text-(--olive) text-[18px]">حطّي كارت الـQR</h3>
            <p className="text-(--ink) text-[15px]">على الترابيزات، والضيوف يمسحوه ويرفعوا من موبايلهم.</p>
          </div>
          <div className="st rv on bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[22px] [box-shadow:rgba(90,70,40,0.6)_0px_14px_30px_-24px,rgba(195,160,102,0.25)_0px_0px_0px_1px_inset] relative text-center">
            <span className="num text-[#e8dcc4] font-[family-name:var(--latin)] text-[34px] font-semibold left-[18px] leading-none absolute top-[14px]">3</span>
            <div className="ic [background:radial-gradient(circle_at_35%_30%,rgb(255,255,255),rgb(242,232,214))] rounded-[50%] [box-shadow:rgba(195,160,102,0.5)_0px_0px_0px_1px_inset] grid place-items-center">
              <svg className="fill-none h-[28px] stroke-(--sage2) w-[28px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.6]" viewBox="0 0 24 24">
                <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
              </svg>
            </div>
            <h3 className="text-(--olive) text-[18px]">استلمي ذكرياتكم</h3>
            <p className="text-(--ink) text-[15px]">كل الصور والفيديوهات والتهاني في ألبوم خاص، تنزّليها في أي وقت.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionQR() {
  return (
    <section className="s [background:linear-gradient(180deg,var(--ivory),#f3ece0)]" id="card">
      <div className="in max-w-[1080px]">
        <div className="h rv on max-w-[620px]">
          <div className="k text-(--gold2) font-[family-name:var(--latin)] text-[15px] italic tracking-[3px]">Your QR card</div>
          <h2 className="text-(--olive) font-[family-name:var(--ruq)] leading-[1.35]">كارت QR بأساميكم</h2>
          <p className="text-(--mute)">بنجهزهولك بجودة طباعة عالية، وتختاري الشكل اللي يليق بفرحك.</p>
          <div className="orn items-center text-(--gold) flex gap-[10px] justify-center">✦</div>
        </div>
        <div className="cards gap-[26px] [@media(max-width:860px)]:overflow-x-auto [@media(max-width:860px)]:[scroll-snap-type:x_mandatory] [@media(max-width:860px)]:[scrollbar-width:none]">
          <figure className="rv on [@media(max-width:860px)]:flex-none [@media(max-width:860px)]:[scroll-snap-align:center]">
            <div className="qcard aspect-[3/4.2] max-w-[78vw] relative right-auto top-auto z-2 [filter:drop-shadow(rgba(80,62,30,0.28)_0px_26px_30px)]">
              <div className="qc items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fffdf8] [box-shadow:rgba(195,160,102,0.4)_0px_0px_0px_1px_inset] flex flex-col h-full overflow-hidden text-center w-full [container-type:inline-size]">
                <svg className="fl a opacity-95 absolute right-[-5%] top-[-3%] w-[46%]" viewBox="0 0 120 120" aria-hidden="true">
                  <g fill="none" stroke="#a9b59c" strokeWidth="1.2" strokeLinecap="round">
                    <path d="M120 10C88 18 64 40 52 72" />
                    <path d="M96 20c-4-12 3-20 12-21-1 10-5 17-12 21z" fill="#ecd9dc" />
                    <path d="M76 36c-9-8-8-18-1-24 5 9 5 17 1 24z" fill="#dde2d3" />
                    <path d="M62 56c-12-3-15-12-13-21 9 4 13 12 13 21z" fill="#ecd9dc" />
                  </g>
                  <circle cx="104" cy="38" r="9" fill="#efd2c8" />
                  <circle cx="104" cy="38" r="4" fill="#e1b4a6" />
                  <circle cx="84" cy="56" r="5" fill="#ecdcbd" />
                </svg>
                <svg className="fl b bottom-[-6%] left-[-8%] opacity-95 absolute w-[46%]" viewBox="0 0 120 120" aria-hidden="true">
                  <g fill="none" stroke="#a9b59c" strokeWidth="1.2" strokeLinecap="round">
                    <path d="M120 10C88 18 64 40 52 72" />
                    <path d="M96 20c-4-12 3-20 12-21-1 10-5 17-12 21z" fill="#ecd9dc" />
                    <path d="M76 36c-9-8-8-18-1-24 5 9 5 17 1 24z" fill="#dde2d3" />
                    <path d="M62 56c-12-3-15-12-13-21 9 4 13 12 13 21z" fill="#ecd9dc" />
                  </g>
                  <circle cx="104" cy="38" r="9" fill="#efd2c8" />
                  <circle cx="104" cy="38" r="4" fill="#e1b4a6" />
                  <circle cx="84" cy="56" r="5" fill="#ecdcbd" />
                </svg>
                <div className="ck text-(--gold2) font-[family-name:var(--latin)] text-[clamp(9px,3.4cqw,13px)] italic tracking-[0.18em]">Share the love</div>
                <div className="cn text-(--olive) font-[family-name:var(--ruq)] text-[13cqw] leading-tight">أحمد<b className="font-[family-name:var(--latin)] font-medium">&amp;</b>مريم</div>
                <div className="cs text-(--ink) text-[5.2cqw] leading-[1.6]">صوّروا فرحتنا وشاركونا صوركم 📸</div>
                <div className="qbox aspect-square bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[3cqw] [box-shadow:rgba(195,160,102,0.55)_0px_0px_0px_1px,rgb(251,245,234)_0px_0px_0px_2.4cqw,rgba(195,160,102,0.4)_0px_0px_0px_2.8cqw] w-3/5">
                  <svg className="block h-full w-full" viewBox="-0.5 -0.5 30 30" shapeRendering="crispEdges">
                    <path d="M0 0h1v1h-1zM1 0h1v1h-1zM2 0h1v1h-1zM3 0h1v1h-1zM4 0h1v1h-1zM5 0h1v1h-1zM6 0h1v1h-1zM8 0h1v1h-1zM10 0h1v1h-1zM12 0h1v1h-1zM13 0h1v1h-1zM14 0h1v1h-1zM15 0h1v1h-1zM17 0h1v1h-1zM18 0h1v1h-1zM19 0h1v1h-1zM22 0h1v1h-1zM23 0h1v1h-1zM24 0h1v1h-1zM25 0h1v1h-1zM26 0h1v1h-1zM27 0h1v1h-1zM28 0h1v1h-1zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h1v1h-1zM10 1h1v1h-1zM11 1h1v1h-1zM12 1h1v1h-1zM13 1h1v1h-1zM16 1h1v1h-1zM18 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM8 2h1v1h-1zM9 2h1v1h-1zM10 2h1v1h-1zM16 2h1v1h-1zM19 2h1v1h-1zM20 2h1v1h-1zM22 2h1v1h-1zM24 2h1v1h-1zM25 2h1v1h-1zM26 2h1v1h-1zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM6 3h1v1h-1zM8 3h1v1h-1zM9 3h1v1h-1zM10 3h1v1h-1zM12 3h1v1h-1zM14 3h1v1h-1zM15 3h1v1h-1zM17 3h1v1h-1zM22 3h1v1h-1zM24 3h1v1h-1zM25 3h1v1h-1zM26 3h1v1h-1zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM8 4h1v1h-1zM11 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM16 4h1v1h-1zM17 4h1v1h-1zM19 4h1v1h-1zM22 4h1v1h-1zM24 4h1v1h-1zM25 4h1v1h-1zM26 4h1v1h-1zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM10 5h1v1h-1zM11 5h1v1h-1zM13 5h1v1h-1zM15 5h1v1h-1zM16 5h1v1h-1zM17 5h1v1h-1zM19 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h1v1h-1zM1 6h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM23 6h1v1h-1zM24 6h1v1h-1zM25 6h1v1h-1zM26 6h1v1h-1zM27 6h1v1h-1zM28 6h1v1h-1zM10 7h1v1h-1zM12 7h1v1h-1zM15 7h1v1h-1zM16 7h1v1h-1zM17 7h1v1h-1zM18 7h1v1h-1zM0 8h1v1h-1zM1 8h1v1h-1zM2 8h1v1h-1zM3 8h1v1h-1zM6 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM11 8h1v1h-1zM12 8h1v1h-1zM13 8h1v1h-1zM15 8h1v1h-1zM16 8h1v1h-1zM17 8h1v1h-1zM18 8h1v1h-1zM19 8h1v1h-1zM20 8h1v1h-1zM21 8h1v1h-1zM24 8h1v1h-1zM25 8h1v1h-1zM26 8h1v1h-1zM28 8h1v1h-1zM0 9h1v1h-1zM2 9h1v1h-1zM3 9h1v1h-1zM7 9h1v1h-1zM8 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM13 9h1v1h-1zM14 9h1v1h-1zM15 9h1v1h-1zM17 9h1v1h-1zM18 9h1v1h-1zM19 9h1v1h-1zM20 9h1v1h-1zM21 9h1v1h-1zM22 9h1v1h-1zM23 9h1v1h-1zM24 9h1v1h-1zM28 9h1v1h-1zM2 10h1v1h-1zM3 10h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM11 10h1v1h-1zM12 10h1v1h-1zM13 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM21 10h1v1h-1zM23 10h1v1h-1zM26 10h1v1h-1zM27 10h1v1h-1zM0 11h1v1h-1zM2 11h1v1h-1zM3 11h1v1h-1zM4 11h1v1h-1zM9 11h1v1h-1zM10 11h1v1h-1zM15 11h1v1h-1zM18 11h1v1h-1zM19 11h1v1h-1zM21 11h1v1h-1zM22 11h1v1h-1zM24 11h1v1h-1zM28 11h1v1h-1zM0 12h1v1h-1zM1 12h1v1h-1zM3 12h1v1h-1zM4 12h1v1h-1zM5 12h1v1h-1zM6 12h1v1h-1zM9 12h1v1h-1zM10 12h1v1h-1zM12 12h1v1h-1zM14 12h1v1h-1zM17 12h1v1h-1zM19 12h1v1h-1zM25 12h1v1h-1zM26 12h1v1h-1zM1 13h1v1h-1zM2 13h1v1h-1zM5 13h1v1h-1zM11 13h1v1h-1zM12 13h1v1h-1zM14 13h1v1h-1zM15 13h1v1h-1zM16 13h1v1h-1zM19 13h1v1h-1zM21 13h1v1h-1zM22 13h1v1h-1zM26 13h1v1h-1zM27 13h1v1h-1zM28 13h1v1h-1zM2 14h1v1h-1zM3 14h1v1h-1zM5 14h1v1h-1zM6 14h1v1h-1zM7 14h1v1h-1zM11 14h1v1h-1zM13 14h1v1h-1zM18 14h1v1h-1zM19 14h1v1h-1zM21 14h1v1h-1zM22 14h1v1h-1zM24 14h1v1h-1zM26 14h1v1h-1zM27 14h1v1h-1zM28 14h1v1h-1zM3 15h1v1h-1zM7 15h1v1h-1zM8 15h1v1h-1zM9 15h1v1h-1zM11 15h1v1h-1zM14 15h1v1h-1zM15 15h1v1h-1zM16 15h1v1h-1zM19 15h1v1h-1zM20 15h1v1h-1zM21 15h1v1h-1zM24 15h1v1h-1zM27 15h1v1h-1zM1 16h1v1h-1zM2 16h1v1h-1zM3 16h1v1h-1zM6 16h1v1h-1zM8 16h1v1h-1zM12 16h1v1h-1zM14 16h1v1h-1zM15 16h1v1h-1zM21 16h1v1h-1zM24 16h1v1h-1zM25 16h1v1h-1zM27 16h1v1h-1zM1 17h1v1h-1zM2 17h1v1h-1zM3 17h1v1h-1zM4 17h1v1h-1zM5 17h1v1h-1zM7 17h1v1h-1zM8 17h1v1h-1zM10 17h1v1h-1zM14 17h1v1h-1zM15 17h1v1h-1zM17 17h1v1h-1zM20 17h1v1h-1zM23 17h1v1h-1zM25 17h1v1h-1zM26 17h1v1h-1zM27 17h1v1h-1zM0 18h1v1h-1zM2 18h1v1h-1zM5 18h1v1h-1zM6 18h1v1h-1zM8 18h1v1h-1zM9 18h1v1h-1zM10 18h1v1h-1zM13 18h1v1h-1zM14 18h1v1h-1zM15 18h1v1h-1zM16 18h1v1h-1zM17 18h1v1h-1zM22 18h1v1h-1zM23 18h1v1h-1zM24 18h1v1h-1zM26 18h1v1h-1zM2 19h1v1h-1zM3 19h1v1h-1zM5 19h1v1h-1zM7 19h1v1h-1zM8 19h1v1h-1zM9 19h1v1h-1zM11 19h1v1h-1zM13 19h1v1h-1zM14 19h1v1h-1zM16 19h1v1h-1zM17 19h1v1h-1zM18 19h1v1h-1zM19 19h1v1h-1zM22 19h1v1h-1zM23 19h1v1h-1zM26 19h1v1h-1zM1 20h1v1h-1zM2 20h1v1h-1zM4 20h1v1h-1zM5 20h1v1h-1zM6 20h1v1h-1zM10 20h1v1h-1zM13 20h1v1h-1zM14 20h1v1h-1zM16 20h1v1h-1zM17 20h1v1h-1zM18 20h1v1h-1zM20 20h1v1h-1zM21 20h1v1h-1zM22 20h1v1h-1zM23 20h1v1h-1zM24 20h1v1h-1zM25 20h1v1h-1zM26 20h1v1h-1zM8 21h1v1h-1zM9 21h1v1h-1zM16 21h1v1h-1zM17 21h1v1h-1zM18 21h1v1h-1zM20 21h1v1h-1zM24 21h1v1h-1zM25 21h1v1h-1zM26 21h1v1h-1zM27 21h1v1h-1zM28 21h1v1h-1zM0 22h1v1h-1zM1 22h1v1h-1zM2 22h1v1h-1zM3 22h1v1h-1zM4 22h1v1h-1zM5 22h1v1h-1zM6 22h1v1h-1zM9 22h1v1h-1zM10 22h1v1h-1zM14 22h1v1h-1zM17 22h1v1h-1zM18 22h1v1h-1zM19 22h1v1h-1zM20 22h1v1h-1zM22 22h1v1h-1zM24 22h1v1h-1zM25 22h1v1h-1zM27 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM9 23h1v1h-1zM10 23h1v1h-1zM11 23h1v1h-1zM12 23h1v1h-1zM13 23h1v1h-1zM14 23h1v1h-1zM18 23h1v1h-1zM20 23h1v1h-1zM24 23h1v1h-1zM25 23h1v1h-1zM0 24h1v1h-1zM2 24h1v1h-1zM3 24h1v1h-1zM4 24h1v1h-1zM6 24h1v1h-1zM9 24h1v1h-1zM10 24h1v1h-1zM11 24h1v1h-1zM15 24h1v1h-1zM17 24h1v1h-1zM18 24h1v1h-1zM20 24h1v1h-1zM21 24h1v1h-1zM22 24h1v1h-1zM23 24h1v1h-1zM24 24h1v1h-1zM26 24h1v1h-1zM27 24h1v1h-1zM0 25h1v1h-1zM2 25h1v1h-1zM3 25h1v1h-1zM4 25h1v1h-1zM6 25h1v1h-1zM8 25h1v1h-1zM9 25h1v1h-1zM10 25h1v1h-1zM11 25h1v1h-1zM13 25h1v1h-1zM15 25h1v1h-1zM16 25h1v1h-1zM19 25h1v1h-1zM20 25h1v1h-1zM21 25h1v1h-1zM23 25h1v1h-1zM24 25h1v1h-1zM25 25h1v1h-1zM28 25h1v1h-1zM0 26h1v1h-1zM2 26h1v1h-1zM3 26h1v1h-1zM4 26h1v1h-1zM6 26h1v1h-1zM8 26h1v1h-1zM10 26h1v1h-1zM12 26h1v1h-1zM14 26h1v1h-1zM17 26h1v1h-1zM18 26h1v1h-1zM19 26h1v1h-1zM20 26h1v1h-1zM23 26h1v1h-1zM26 26h1v1h-1zM28 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM8 27h1v1h-1zM9 27h1v1h-1zM10 27h1v1h-1zM12 27h1v1h-1zM13 27h1v1h-1zM20 27h1v1h-1zM21 27h1v1h-1zM25 27h1v1h-1zM27 27h1v1h-1zM0 28h1v1h-1zM1 28h1v1h-1zM2 28h1v1h-1zM3 28h1v1h-1zM4 28h1v1h-1zM5 28h1v1h-1zM6 28h1v1h-1zM8 28h1v1h-1zM9 28h1v1h-1zM10 28h1v1h-1zM11 28h1v1h-1zM19 28h1v1h-1zM20 28h1v1h-1zM21 28h1v1h-1zM27 28h1v1h-1z" fill="#4a262d" />
                  </svg>
                </div>
                <div className="cl text-(--mute) text-[4cqw]">امسحوا الكود بكاميرا الموبايل</div>
                <div className="cl text-(--mute) text-[4cqw]" style={{ marginTop: "4cqw" }}>🔒 الصور بتوصل للعروسين بس</div>
                <div className="cf text-(--sage2) text-[4.2cqw]">١٨ ديسمبر ٢٠٢٦ · ألبوم ذكريات <b>رُوزا</b></div>
              </div>
            </div>
            <figcaption className="text-(--mute) text-[13.5px] text-center">عاجي وذهبي</figcaption>
          </figure>
          <figure className="rv on [@media(max-width:860px)]:flex-none [@media(max-width:860px)]:[scroll-snap-align:center]">
            <div className="qcard aspect-[3/4.2] max-w-[78vw] relative right-auto top-auto z-2 [filter:drop-shadow(rgba(80,62,30,0.28)_0px_26px_30px)]">
              <div className="qc dark items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#3f4b37] shadow-none flex flex-col h-full overflow-hidden text-center w-full [container-type:inline-size]">
                <div className="ck text-(--gold2) font-[family-name:var(--latin)] text-[clamp(9px,3.4cqw,13px)] italic tracking-[0.18em]">Share the love</div>
                <div className="cn text-[#f6ecd8] font-[family-name:var(--ruq)] text-[13cqw] leading-tight">أحمد<b className="font-[family-name:var(--latin)] font-medium">&amp;</b>مريم</div>
                <div className="cs text-[#e9e2cf] text-[5.2cqw] leading-[1.6]">صوّروا فرحتنا وشاركونا صوركم 📸</div>
                <div className="qbox aspect-square bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[3cqw] [box-shadow:rgba(222,196,140,0.6)_0px_0px_0px_1px,rgb(72,86,64)_0px_0px_0px_2.4cqw,rgba(222,196,140,0.45)_0px_0px_0px_2.8cqw] w-3/5">
                  <svg className="block h-full w-full" viewBox="-0.5 -0.5 30 30" shapeRendering="crispEdges">
                    <path d="M0 0h1v1h-1zM1 0h1v1h-1zM2 0h1v1h-1zM3 0h1v1h-1zM4 0h1v1h-1zM5 0h1v1h-1zM6 0h1v1h-1zM8 0h1v1h-1zM10 0h1v1h-1zM12 0h1v1h-1zM13 0h1v1h-1zM14 0h1v1h-1zM15 0h1v1h-1zM17 0h1v1h-1zM18 0h1v1h-1zM19 0h1v1h-1zM22 0h1v1h-1zM23 0h1v1h-1zM24 0h1v1h-1zM25 0h1v1h-1zM26 0h1v1h-1zM27 0h1v1h-1zM28 0h1v1h-1zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h1v1h-1zM10 1h1v1h-1zM11 1h1v1h-1zM12 1h1v1h-1zM13 1h1v1h-1zM16 1h1v1h-1zM18 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM8 2h1v1h-1zM9 2h1v1h-1zM10 2h1v1h-1zM16 2h1v1h-1zM19 2h1v1h-1zM20 2h1v1h-1zM22 2h1v1h-1zM24 2h1v1h-1zM25 2h1v1h-1zM26 2h1v1h-1zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM6 3h1v1h-1zM8 3h1v1h-1zM9 3h1v1h-1zM10 3h1v1h-1zM12 3h1v1h-1zM14 3h1v1h-1zM15 3h1v1h-1zM17 3h1v1h-1zM22 3h1v1h-1zM24 3h1v1h-1zM25 3h1v1h-1zM26 3h1v1h-1zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM8 4h1v1h-1zM11 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM16 4h1v1h-1zM17 4h1v1h-1zM19 4h1v1h-1zM22 4h1v1h-1zM24 4h1v1h-1zM25 4h1v1h-1zM26 4h1v1h-1zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM10 5h1v1h-1zM11 5h1v1h-1zM13 5h1v1h-1zM15 5h1v1h-1zM16 5h1v1h-1zM17 5h1v1h-1zM19 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h1v1h-1zM1 6h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM23 6h1v1h-1zM24 6h1v1h-1zM25 6h1v1h-1zM26 6h1v1h-1zM27 6h1v1h-1zM28 6h1v1h-1zM10 7h1v1h-1zM12 7h1v1h-1zM15 7h1v1h-1zM16 7h1v1h-1zM17 7h1v1h-1zM18 7h1v1h-1zM0 8h1v1h-1zM1 8h1v1h-1zM2 8h1v1h-1zM3 8h1v1h-1zM6 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM11 8h1v1h-1zM12 8h1v1h-1zM13 8h1v1h-1zM15 8h1v1h-1zM16 8h1v1h-1zM17 8h1v1h-1zM18 8h1v1h-1zM19 8h1v1h-1zM20 8h1v1h-1zM21 8h1v1h-1zM24 8h1v1h-1zM25 8h1v1h-1zM26 8h1v1h-1zM28 8h1v1h-1zM0 9h1v1h-1zM2 9h1v1h-1zM3 9h1v1h-1zM7 9h1v1h-1zM8 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM13 9h1v1h-1zM14 9h1v1h-1zM15 9h1v1h-1zM17 9h1v1h-1zM18 9h1v1h-1zM19 9h1v1h-1zM20 9h1v1h-1zM21 9h1v1h-1zM22 9h1v1h-1zM23 9h1v1h-1zM24 9h1v1h-1zM28 9h1v1h-1zM2 10h1v1h-1zM3 10h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM11 10h1v1h-1zM12 10h1v1h-1zM13 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM21 10h1v1h-1zM23 10h1v1h-1zM26 10h1v1h-1zM27 10h1v1h-1zM0 11h1v1h-1zM2 11h1v1h-1zM3 11h1v1h-1zM4 11h1v1h-1zM9 11h1v1h-1zM10 11h1v1h-1zM15 11h1v1h-1zM18 11h1v1h-1zM19 11h1v1h-1zM21 11h1v1h-1zM22 11h1v1h-1zM24 11h1v1h-1zM28 11h1v1h-1zM0 12h1v1h-1zM1 12h1v1h-1zM3 12h1v1h-1zM4 12h1v1h-1zM5 12h1v1h-1zM6 12h1v1h-1zM9 12h1v1h-1zM10 12h1v1h-1zM12 12h1v1h-1zM14 12h1v1h-1zM17 12h1v1h-1zM19 12h1v1h-1zM25 12h1v1h-1zM26 12h1v1h-1zM1 13h1v1h-1zM2 13h1v1h-1zM5 13h1v1h-1zM11 13h1v1h-1zM12 13h1v1h-1zM14 13h1v1h-1zM15 13h1v1h-1zM16 13h1v1h-1zM19 13h1v1h-1zM21 13h1v1h-1zM22 13h1v1h-1zM26 13h1v1h-1zM27 13h1v1h-1zM28 13h1v1h-1zM2 14h1v1h-1zM3 14h1v1h-1zM5 14h1v1h-1zM6 14h1v1h-1zM7 14h1v1h-1zM11 14h1v1h-1zM13 14h1v1h-1zM18 14h1v1h-1zM19 14h1v1h-1zM21 14h1v1h-1zM22 14h1v1h-1zM24 14h1v1h-1zM26 14h1v1h-1zM27 14h1v1h-1zM28 14h1v1h-1zM3 15h1v1h-1zM7 15h1v1h-1zM8 15h1v1h-1zM9 15h1v1h-1zM11 15h1v1h-1zM14 15h1v1h-1zM15 15h1v1h-1zM16 15h1v1h-1zM19 15h1v1h-1zM20 15h1v1h-1zM21 15h1v1h-1zM24 15h1v1h-1zM27 15h1v1h-1zM1 16h1v1h-1zM2 16h1v1h-1zM3 16h1v1h-1zM6 16h1v1h-1zM8 16h1v1h-1zM12 16h1v1h-1zM14 16h1v1h-1zM15 16h1v1h-1zM21 16h1v1h-1zM24 16h1v1h-1zM25 16h1v1h-1zM27 16h1v1h-1zM1 17h1v1h-1zM2 17h1v1h-1zM3 17h1v1h-1zM4 17h1v1h-1zM5 17h1v1h-1zM7 17h1v1h-1zM8 17h1v1h-1zM10 17h1v1h-1zM14 17h1v1h-1zM15 17h1v1h-1zM17 17h1v1h-1zM20 17h1v1h-1zM23 17h1v1h-1zM25 17h1v1h-1zM26 17h1v1h-1zM27 17h1v1h-1zM0 18h1v1h-1zM2 18h1v1h-1zM5 18h1v1h-1zM6 18h1v1h-1zM8 18h1v1h-1zM9 18h1v1h-1zM10 18h1v1h-1zM13 18h1v1h-1zM14 18h1v1h-1zM15 18h1v1h-1zM16 18h1v1h-1zM17 18h1v1h-1zM22 18h1v1h-1zM23 18h1v1h-1zM24 18h1v1h-1zM26 18h1v1h-1zM2 19h1v1h-1zM3 19h1v1h-1zM5 19h1v1h-1zM7 19h1v1h-1zM8 19h1v1h-1zM9 19h1v1h-1zM11 19h1v1h-1zM13 19h1v1h-1zM14 19h1v1h-1zM16 19h1v1h-1zM17 19h1v1h-1zM18 19h1v1h-1zM19 19h1v1h-1zM22 19h1v1h-1zM23 19h1v1h-1zM26 19h1v1h-1zM1 20h1v1h-1zM2 20h1v1h-1zM4 20h1v1h-1zM5 20h1v1h-1zM6 20h1v1h-1zM10 20h1v1h-1zM13 20h1v1h-1zM14 20h1v1h-1zM16 20h1v1h-1zM17 20h1v1h-1zM18 20h1v1h-1zM20 20h1v1h-1zM21 20h1v1h-1zM22 20h1v1h-1zM23 20h1v1h-1zM24 20h1v1h-1zM25 20h1v1h-1zM26 20h1v1h-1zM8 21h1v1h-1zM9 21h1v1h-1zM16 21h1v1h-1zM17 21h1v1h-1zM18 21h1v1h-1zM20 21h1v1h-1zM24 21h1v1h-1zM25 21h1v1h-1zM26 21h1v1h-1zM27 21h1v1h-1zM28 21h1v1h-1zM0 22h1v1h-1zM1 22h1v1h-1zM2 22h1v1h-1zM3 22h1v1h-1zM4 22h1v1h-1zM5 22h1v1h-1zM6 22h1v1h-1zM9 22h1v1h-1zM10 22h1v1h-1zM14 22h1v1h-1zM17 22h1v1h-1zM18 22h1v1h-1zM19 22h1v1h-1zM20 22h1v1h-1zM22 22h1v1h-1zM24 22h1v1h-1zM25 22h1v1h-1zM27 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM9 23h1v1h-1zM10 23h1v1h-1zM11 23h1v1h-1zM12 23h1v1h-1zM13 23h1v1h-1zM14 23h1v1h-1zM18 23h1v1h-1zM20 23h1v1h-1zM24 23h1v1h-1zM25 23h1v1h-1zM0 24h1v1h-1zM2 24h1v1h-1zM3 24h1v1h-1zM4 24h1v1h-1zM6 24h1v1h-1zM9 24h1v1h-1zM10 24h1v1h-1zM11 24h1v1h-1zM15 24h1v1h-1zM17 24h1v1h-1zM18 24h1v1h-1zM20 24h1v1h-1zM21 24h1v1h-1zM22 24h1v1h-1zM23 24h1v1h-1zM24 24h1v1h-1zM26 24h1v1h-1zM27 24h1v1h-1zM0 25h1v1h-1zM2 25h1v1h-1zM3 25h1v1h-1zM4 25h1v1h-1zM6 25h1v1h-1zM8 25h1v1h-1zM9 25h1v1h-1zM10 25h1v1h-1zM11 25h1v1h-1zM13 25h1v1h-1zM15 25h1v1h-1zM16 25h1v1h-1zM19 25h1v1h-1zM20 25h1v1h-1zM21 25h1v1h-1zM23 25h1v1h-1zM24 25h1v1h-1zM25 25h1v1h-1zM28 25h1v1h-1zM0 26h1v1h-1zM2 26h1v1h-1zM3 26h1v1h-1zM4 26h1v1h-1zM6 26h1v1h-1zM8 26h1v1h-1zM10 26h1v1h-1zM12 26h1v1h-1zM14 26h1v1h-1zM17 26h1v1h-1zM18 26h1v1h-1zM19 26h1v1h-1zM20 26h1v1h-1zM23 26h1v1h-1zM26 26h1v1h-1zM28 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM8 27h1v1h-1zM9 27h1v1h-1zM10 27h1v1h-1zM12 27h1v1h-1zM13 27h1v1h-1zM20 27h1v1h-1zM21 27h1v1h-1zM25 27h1v1h-1zM27 27h1v1h-1zM0 28h1v1h-1zM1 28h1v1h-1zM2 28h1v1h-1zM3 28h1v1h-1zM4 28h1v1h-1zM5 28h1v1h-1zM6 28h1v1h-1zM8 28h1v1h-1zM9 28h1v1h-1zM10 28h1v1h-1zM11 28h1v1h-1zM19 28h1v1h-1zM20 28h1v1h-1zM21 28h1v1h-1zM27 28h1v1h-1z" fill="#2f3a29" />
                  </svg>
                </div>
                <div className="cl text-[#cfc6ad] text-[4cqw]">امسحوا الكود بكاميرا الموبايل</div>
                <div className="cl text-[#cfc6ad] text-[4cqw]" style={{ marginTop: "4cqw" }}>🔒 الصور بتوصل للعروسين بس</div>
                <div className="cf text-[#d8cfb6] text-[4.2cqw]">١٨ ديسمبر ٢٠٢٦ · ألبوم ذكريات <b>رُوزا</b></div>
              </div>
            </div>
            <figcaption className="text-(--mute) text-[13.5px] text-center">زيتوني فخم</figcaption>
          </figure>
          <figure className="rv on [@media(max-width:860px)]:flex-none [@media(max-width:860px)]:[scroll-snap-align:center]">
            <div className="qcard aspect-[3/4.2] max-w-[78vw] relative right-auto top-auto z-2 [filter:drop-shadow(rgba(80,62,30,0.28)_0px_26px_30px)]">
              <div className="qc blush items-center [background:linear-gradient(rgb(253,246,242),rgb(246,228,221))] [box-shadow:rgba(195,160,102,0.4)_0px_0px_0px_1px_inset] flex flex-col h-full overflow-hidden text-center w-full [container-type:inline-size]">
                <svg className="fl a opacity-95 absolute right-[-5%] top-[-3%] w-[46%]" viewBox="0 0 120 120" aria-hidden="true">
                  <g fill="none" stroke="#a9b59c" strokeWidth="1.2" strokeLinecap="round">
                    <path d="M120 10C88 18 64 40 52 72" />
                    <path d="M96 20c-4-12 3-20 12-21-1 10-5 17-12 21z" fill="#ecd9dc" />
                    <path d="M76 36c-9-8-8-18-1-24 5 9 5 17 1 24z" fill="#dde2d3" />
                    <path d="M62 56c-12-3-15-12-13-21 9 4 13 12 13 21z" fill="#ecd9dc" />
                  </g>
                  <circle cx="104" cy="38" r="9" fill="#efd2c8" />
                  <circle cx="104" cy="38" r="4" fill="#e1b4a6" />
                  <circle cx="84" cy="56" r="5" fill="#ecdcbd" />
                </svg>
                <svg className="fl b bottom-[-6%] left-[-8%] opacity-95 absolute w-[46%]" viewBox="0 0 120 120" aria-hidden="true">
                  <g fill="none" stroke="#a9b59c" strokeWidth="1.2" strokeLinecap="round">
                    <path d="M120 10C88 18 64 40 52 72" />
                    <path d="M96 20c-4-12 3-20 12-21-1 10-5 17-12 21z" fill="#ecd9dc" />
                    <path d="M76 36c-9-8-8-18-1-24 5 9 5 17 1 24z" fill="#dde2d3" />
                    <path d="M62 56c-12-3-15-12-13-21 9 4 13 12 13 21z" fill="#ecd9dc" />
                  </g>
                  <circle cx="104" cy="38" r="9" fill="#efd2c8" />
                  <circle cx="104" cy="38" r="4" fill="#e1b4a6" />
                  <circle cx="84" cy="56" r="5" fill="#ecdcbd" />
                </svg>
                <div className="ck text-(--gold2) font-[family-name:var(--latin)] text-[clamp(9px,3.4cqw,13px)] italic tracking-[0.18em]">Share the love</div>
                <div className="cn text-(--olive) font-[family-name:var(--ruq)] text-[13cqw] leading-tight">أحمد<b className="font-[family-name:var(--latin)] font-medium">&amp;</b>مريم</div>
                <div className="cs text-(--ink) text-[5.2cqw] leading-[1.6]">صوّروا فرحتنا وشاركونا صوركم 📸</div>
                <div className="qbox aspect-square bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[3cqw] [box-shadow:rgba(195,160,102,0.55)_0px_0px_0px_1px,rgb(251,245,234)_0px_0px_0px_2.4cqw,rgba(195,160,102,0.4)_0px_0px_0px_2.8cqw] w-3/5">
                  <svg className="block h-full w-full" viewBox="-0.5 -0.5 30 30" shapeRendering="crispEdges">
                    <path d="M0 0h1v1h-1zM1 0h1v1h-1zM2 0h1v1h-1zM3 0h1v1h-1zM4 0h1v1h-1zM5 0h1v1h-1zM6 0h1v1h-1zM8 0h1v1h-1zM10 0h1v1h-1zM12 0h1v1h-1zM13 0h1v1h-1zM14 0h1v1h-1zM15 0h1v1h-1zM17 0h1v1h-1zM18 0h1v1h-1zM19 0h1v1h-1zM22 0h1v1h-1zM23 0h1v1h-1zM24 0h1v1h-1zM25 0h1v1h-1zM26 0h1v1h-1zM27 0h1v1h-1zM28 0h1v1h-1zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h1v1h-1zM10 1h1v1h-1zM11 1h1v1h-1zM12 1h1v1h-1zM13 1h1v1h-1zM16 1h1v1h-1zM18 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM8 2h1v1h-1zM9 2h1v1h-1zM10 2h1v1h-1zM16 2h1v1h-1zM19 2h1v1h-1zM20 2h1v1h-1zM22 2h1v1h-1zM24 2h1v1h-1zM25 2h1v1h-1zM26 2h1v1h-1zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM6 3h1v1h-1zM8 3h1v1h-1zM9 3h1v1h-1zM10 3h1v1h-1zM12 3h1v1h-1zM14 3h1v1h-1zM15 3h1v1h-1zM17 3h1v1h-1zM22 3h1v1h-1zM24 3h1v1h-1zM25 3h1v1h-1zM26 3h1v1h-1zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM8 4h1v1h-1zM11 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM16 4h1v1h-1zM17 4h1v1h-1zM19 4h1v1h-1zM22 4h1v1h-1zM24 4h1v1h-1zM25 4h1v1h-1zM26 4h1v1h-1zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM10 5h1v1h-1zM11 5h1v1h-1zM13 5h1v1h-1zM15 5h1v1h-1zM16 5h1v1h-1zM17 5h1v1h-1zM19 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h1v1h-1zM1 6h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM23 6h1v1h-1zM24 6h1v1h-1zM25 6h1v1h-1zM26 6h1v1h-1zM27 6h1v1h-1zM28 6h1v1h-1zM10 7h1v1h-1zM12 7h1v1h-1zM15 7h1v1h-1zM16 7h1v1h-1zM17 7h1v1h-1zM18 7h1v1h-1zM0 8h1v1h-1zM1 8h1v1h-1zM2 8h1v1h-1zM3 8h1v1h-1zM6 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM11 8h1v1h-1zM12 8h1v1h-1zM13 8h1v1h-1zM15 8h1v1h-1zM16 8h1v1h-1zM17 8h1v1h-1zM18 8h1v1h-1zM19 8h1v1h-1zM20 8h1v1h-1zM21 8h1v1h-1zM24 8h1v1h-1zM25 8h1v1h-1zM26 8h1v1h-1zM28 8h1v1h-1zM0 9h1v1h-1zM2 9h1v1h-1zM3 9h1v1h-1zM7 9h1v1h-1zM8 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM13 9h1v1h-1zM14 9h1v1h-1zM15 9h1v1h-1zM17 9h1v1h-1zM18 9h1v1h-1zM19 9h1v1h-1zM20 9h1v1h-1zM21 9h1v1h-1zM22 9h1v1h-1zM23 9h1v1h-1zM24 9h1v1h-1zM28 9h1v1h-1zM2 10h1v1h-1zM3 10h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM11 10h1v1h-1zM12 10h1v1h-1zM13 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM21 10h1v1h-1zM23 10h1v1h-1zM26 10h1v1h-1zM27 10h1v1h-1zM0 11h1v1h-1zM2 11h1v1h-1zM3 11h1v1h-1zM4 11h1v1h-1zM9 11h1v1h-1zM10 11h1v1h-1zM15 11h1v1h-1zM18 11h1v1h-1zM19 11h1v1h-1zM21 11h1v1h-1zM22 11h1v1h-1zM24 11h1v1h-1zM28 11h1v1h-1zM0 12h1v1h-1zM1 12h1v1h-1zM3 12h1v1h-1zM4 12h1v1h-1zM5 12h1v1h-1zM6 12h1v1h-1zM9 12h1v1h-1zM10 12h1v1h-1zM12 12h1v1h-1zM14 12h1v1h-1zM17 12h1v1h-1zM19 12h1v1h-1zM25 12h1v1h-1zM26 12h1v1h-1zM1 13h1v1h-1zM2 13h1v1h-1zM5 13h1v1h-1zM11 13h1v1h-1zM12 13h1v1h-1zM14 13h1v1h-1zM15 13h1v1h-1zM16 13h1v1h-1zM19 13h1v1h-1zM21 13h1v1h-1zM22 13h1v1h-1zM26 13h1v1h-1zM27 13h1v1h-1zM28 13h1v1h-1zM2 14h1v1h-1zM3 14h1v1h-1zM5 14h1v1h-1zM6 14h1v1h-1zM7 14h1v1h-1zM11 14h1v1h-1zM13 14h1v1h-1zM18 14h1v1h-1zM19 14h1v1h-1zM21 14h1v1h-1zM22 14h1v1h-1zM24 14h1v1h-1zM26 14h1v1h-1zM27 14h1v1h-1zM28 14h1v1h-1zM3 15h1v1h-1zM7 15h1v1h-1zM8 15h1v1h-1zM9 15h1v1h-1zM11 15h1v1h-1zM14 15h1v1h-1zM15 15h1v1h-1zM16 15h1v1h-1zM19 15h1v1h-1zM20 15h1v1h-1zM21 15h1v1h-1zM24 15h1v1h-1zM27 15h1v1h-1zM1 16h1v1h-1zM2 16h1v1h-1zM3 16h1v1h-1zM6 16h1v1h-1zM8 16h1v1h-1zM12 16h1v1h-1zM14 16h1v1h-1zM15 16h1v1h-1zM21 16h1v1h-1zM24 16h1v1h-1zM25 16h1v1h-1zM27 16h1v1h-1zM1 17h1v1h-1zM2 17h1v1h-1zM3 17h1v1h-1zM4 17h1v1h-1zM5 17h1v1h-1zM7 17h1v1h-1zM8 17h1v1h-1zM10 17h1v1h-1zM14 17h1v1h-1zM15 17h1v1h-1zM17 17h1v1h-1zM20 17h1v1h-1zM23 17h1v1h-1zM25 17h1v1h-1zM26 17h1v1h-1zM27 17h1v1h-1zM0 18h1v1h-1zM2 18h1v1h-1zM5 18h1v1h-1zM6 18h1v1h-1zM8 18h1v1h-1zM9 18h1v1h-1zM10 18h1v1h-1zM13 18h1v1h-1zM14 18h1v1h-1zM15 18h1v1h-1zM16 18h1v1h-1zM17 18h1v1h-1zM22 18h1v1h-1zM23 18h1v1h-1zM24 18h1v1h-1zM26 18h1v1h-1zM2 19h1v1h-1zM3 19h1v1h-1zM5 19h1v1h-1zM7 19h1v1h-1zM8 19h1v1h-1zM9 19h1v1h-1zM11 19h1v1h-1zM13 19h1v1h-1zM14 19h1v1h-1zM16 19h1v1h-1zM17 19h1v1h-1zM18 19h1v1h-1zM19 19h1v1h-1zM22 19h1v1h-1zM23 19h1v1h-1zM26 19h1v1h-1zM1 20h1v1h-1zM2 20h1v1h-1zM4 20h1v1h-1zM5 20h1v1h-1zM6 20h1v1h-1zM10 20h1v1h-1zM13 20h1v1h-1zM14 20h1v1h-1zM16 20h1v1h-1zM17 20h1v1h-1zM18 20h1v1h-1zM20 20h1v1h-1zM21 20h1v1h-1zM22 20h1v1h-1zM23 20h1v1h-1zM24 20h1v1h-1zM25 20h1v1h-1zM26 20h1v1h-1zM8 21h1v1h-1zM9 21h1v1h-1zM16 21h1v1h-1zM17 21h1v1h-1zM18 21h1v1h-1zM20 21h1v1h-1zM24 21h1v1h-1zM25 21h1v1h-1zM26 21h1v1h-1zM27 21h1v1h-1zM28 21h1v1h-1zM0 22h1v1h-1zM1 22h1v1h-1zM2 22h1v1h-1zM3 22h1v1h-1zM4 22h1v1h-1zM5 22h1v1h-1zM6 22h1v1h-1zM9 22h1v1h-1zM10 22h1v1h-1zM14 22h1v1h-1zM17 22h1v1h-1zM18 22h1v1h-1zM19 22h1v1h-1zM20 22h1v1h-1zM22 22h1v1h-1zM24 22h1v1h-1zM25 22h1v1h-1zM27 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM9 23h1v1h-1zM10 23h1v1h-1zM11 23h1v1h-1zM12 23h1v1h-1zM13 23h1v1h-1zM14 23h1v1h-1zM18 23h1v1h-1zM20 23h1v1h-1zM24 23h1v1h-1zM25 23h1v1h-1zM0 24h1v1h-1zM2 24h1v1h-1zM3 24h1v1h-1zM4 24h1v1h-1zM6 24h1v1h-1zM9 24h1v1h-1zM10 24h1v1h-1zM11 24h1v1h-1zM15 24h1v1h-1zM17 24h1v1h-1zM18 24h1v1h-1zM20 24h1v1h-1zM21 24h1v1h-1zM22 24h1v1h-1zM23 24h1v1h-1zM24 24h1v1h-1zM26 24h1v1h-1zM27 24h1v1h-1zM0 25h1v1h-1zM2 25h1v1h-1zM3 25h1v1h-1zM4 25h1v1h-1zM6 25h1v1h-1zM8 25h1v1h-1zM9 25h1v1h-1zM10 25h1v1h-1zM11 25h1v1h-1zM13 25h1v1h-1zM15 25h1v1h-1zM16 25h1v1h-1zM19 25h1v1h-1zM20 25h1v1h-1zM21 25h1v1h-1zM23 25h1v1h-1zM24 25h1v1h-1zM25 25h1v1h-1zM28 25h1v1h-1zM0 26h1v1h-1zM2 26h1v1h-1zM3 26h1v1h-1zM4 26h1v1h-1zM6 26h1v1h-1zM8 26h1v1h-1zM10 26h1v1h-1zM12 26h1v1h-1zM14 26h1v1h-1zM17 26h1v1h-1zM18 26h1v1h-1zM19 26h1v1h-1zM20 26h1v1h-1zM23 26h1v1h-1zM26 26h1v1h-1zM28 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM8 27h1v1h-1zM9 27h1v1h-1zM10 27h1v1h-1zM12 27h1v1h-1zM13 27h1v1h-1zM20 27h1v1h-1zM21 27h1v1h-1zM25 27h1v1h-1zM27 27h1v1h-1zM0 28h1v1h-1zM1 28h1v1h-1zM2 28h1v1h-1zM3 28h1v1h-1zM4 28h1v1h-1zM5 28h1v1h-1zM6 28h1v1h-1zM8 28h1v1h-1zM9 28h1v1h-1zM10 28h1v1h-1zM11 28h1v1h-1zM19 28h1v1h-1zM20 28h1v1h-1zM21 28h1v1h-1zM27 28h1v1h-1z" fill="#4a262d" />
                  </svg>
                </div>
                <div className="cl text-(--mute) text-[4cqw]">امسحوا الكود بكاميرا الموبايل</div>
                <div className="cl text-(--mute) text-[4cqw]" style={{ marginTop: "4cqw" }}>🔒 الصور بتوصل للعروسين بس</div>
                <div className="cf text-(--sage2) text-[4.2cqw]">١٨ ديسمبر ٢٠٢٦ · ألبوم ذكريات <b>رُوزا</b></div>
              </div>
            </div>
            <figcaption className="text-(--mute) text-[13.5px] text-center">بلاش وردي</figcaption>
          </figure>
        </div>
        <p className="qnote rv on text-(--sage2) text-[15px] text-center"><span className="swipe text-(--mute) text-[13px]">← اسحبي عشان تشوفي باقي الأشكال →</span><br />جرّبي تمسحي الكود بموبايلك — هيفتحلك صفحة الضيف التجريبية 📱</p>
      </div>
    </section>
  );
}

function ImportedSection3() {
  const [theme, setTheme] = useState<"sage" | "blush">("sage");
  const demoSrc = theme === "sage" ? "/m/index.html#demo=sage" : "/m/index.html?d=blush#demo=blush";
  return (
    <section className="s" id="demo">
      <div className="in demo items-center grid gap-[40px] max-w-[1080px]">
        <div>
          <div className="h rv on max-w-[620px]" style={{ textAlign: "right", margin: "0px 0px 22px" }}>
            <div className="k text-(--gold2) font-[family-name:var(--latin)] text-[15px] italic tracking-[3px]">Live demo</div>
            <span className="who bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#9456631f] rounded-[99px] text-(--olive) inline-block text-[12.5px] font-bold">📱 تجربة الضيف</span>
            <h2 className="text-(--olive) font-[family-name:var(--ruq)] leading-[1.35]">جرّبي زي الضيف بالظبط</h2>
            <p className="text-(--mute)">دي نفس الصفحة اللي ضيوفك هيشوفوها. اختاري صور من جهازك وشوفي الرفع — في التجربة دي مفيش حاجة بتترفع فعلًا.</p>
          </div>
          <ul className="dl grid list-none">
            <li className="rv on items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[16px] [box-shadow:rgba(195,160,102,0.22)_0px_0px_0px_1px_inset] flex gap-[12px]">
              <i className="text-[20px] not-italic leading-normal">📸</i>
              <div>
                <b className="block">زرار واحد كبير</b>
                <span className="text-(--mute) text-[14.5px]">الضيف يختار كذا صورة وفيديو مرة واحدة من موبايله.</span>
              </div>
            </li>
            <li className="rv on items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[16px] [box-shadow:rgba(195,160,102,0.22)_0px_0px_0px_1px_inset] flex gap-[12px]">
              <i className="text-[20px] not-italic leading-normal">⏳</i>
              <div>
                <b className="block">يشوف الرفع لحظة بلحظة</b>
                <span className="text-(--mute) text-[14.5px]">نسبة واضحة وعلامة ✓ على كل صورة توصل.</span>
              </div>
            </li>
            <li className="rv on items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[16px] [box-shadow:rgba(195,160,102,0.22)_0px_0px_0px_1px_inset] flex gap-[12px]">
              <i className="text-[20px] not-italic leading-normal">💌</i>
              <div>
                <b className="block">تهنئة واسم اختياريين</b>
                <span className="text-(--mute) text-[14.5px]">ولو مش عايز يكتب حاجة، يرفع وخلاص.</span>
              </div>
            </li>
            <li className="rv on items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[16px] [box-shadow:rgba(195,160,102,0.22)_0px_0px_0px_1px_inset] flex gap-[12px]">
              <i className="text-[20px] not-italic leading-normal">⚡</i>
              <div>
                <b className="block">سريعة حتى على نت ضعيف</b>
                <span className="text-(--mute) text-[14.5px]">الصور بتتصغّر على الموبايل قبل الرفع من غير ما جودتها تبان أقل.</span>
              </div>
            </li>
          </ul>
        </div>
        <div className="rv on [scroll-margin-top:84px]" id="tryIt">
          <div className="pick grid gap-[10px] grid-cols-[1fr_1fr] max-w-[88vw] w-[330px]" role="tablist" aria-label="اختاري التصميم"><button className={theme === "sage" ? ON_OP : OFF_OP} type="button" role="tab" aria-selected={theme === "sage"} onClick={() => setTheme("sage")}><img className="rounded-[10px] block flex-none h-[60px] max-w-full object-cover w-[44px]" src="/site-assets/a78364cdf70bbe1b.webp" alt="" loading="lazy" /><span><b className="block font-[family-name:var(--latin)] text-[17px] leading-[1.2]">Sage</b><small className="text-(--mute) text-[12.5px]">زيتون ورخام</small></span></button><button className={theme === "blush" ? ON_OP : OFF_OP} type="button" role="tab" aria-selected={theme === "blush"} onClick={() => setTheme("blush")}><img className="rounded-[10px] block flex-none h-[60px] max-w-full object-cover w-[44px]" src="/site-assets/2f0b60128dff2519.webp" alt="" loading="lazy" /><span><b className="block font-[family-name:var(--latin)] text-[17px] leading-[1.2]">Blush</b><small className="text-(--mute) text-[12.5px]">بحيرة وورد</small></span></button></div>
          <div className={(theme === "blush" ? "blush " : "") + "dev aspect-[9/18.6] [box-shadow:rgba(45,25,28,0.6)_0px_40px_60px_-26px,rgb(58,60,53)_0px_0px_0px_2px_inset] max-w-[88vw]"} id="dev">
            <div className="scr bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-accent rounded-[36px] h-full overflow-hidden w-full">
              <iframe sandbox="allow-scripts allow-forms allow-presentation allow-popups" className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--ivory) block h-full w-full [border:0px]" id="devF" src={demoSrc} title="تجربة صفحة الضيف" loading="lazy" />
            </div>
          </div>
          <p className="devcap text-(--mute) text-[14px] text-center">🔒 تجربة توضيحية: الصور اللي هتختاريها مش بتترفع على أي سيرفر.<br />مرّري جوه الموبايل وجرّبي · <a className="no-underline [font-weight:700]" style={{ color: "var(--gold2)" }} href={"/m/index.html#demo=" + theme} id="devFull">افتحيها بملء الشاشة</a></p>
        </div>
      </div>
    </section>
  );
}

function ImportedSection4() {
  const [filter, setFilter] = useState<"all" | "p" | "v" | "m">("all");
  const [downloadNote, setDownloadNote] = useState(false);
  const shows = (kind: "p" | "v" | "m") => filter === "all" || filter === kind;
  return (
    <section className="s [background:linear-gradient(180deg,#f3ece0,var(--ivory))]" id="album">
      <div className="in max-w-[1080px]">
        <div className="h rv on max-w-[620px]">
          <div className="k text-(--gold2) font-[family-name:var(--latin)] text-[15px] italic tracking-[3px]">Your private album</div>
          <span className="who bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#9456631f] rounded-[99px] text-(--olive) inline-block text-[12.5px] font-bold">👰 للعروسين بس</span>
          <h2 className="text-(--olive) font-[family-name:var(--ruq)] leading-[1.35]">ألبومكم الخاص</h2>
          <p className="text-(--mute)">ده اللي بتشوفوه إنتوا، بكود سري. الضيوف ما بيشوفوهوش. (بيانات توضيحية)</p>
          <div className="orn items-center text-(--gold) flex gap-[10px] justify-center">✦</div>
        </div>
        <div className="abox rv on bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[26px] [box-shadow:rgba(80,62,30,0.6)_0px_30px_60px_-40px,rgba(195,160,102,0.25)_0px_0px_0px_1px_inset] max-w-[860px]">
          <div className="ahead items-center flex flex-wrap gap-[12px] justify-between [border-bottom:1px_solid_rgb(239,230,214)]">
            <div className="t text-(--olive) font-[family-name:var(--ruq)] text-[26px] leading-[1.2]">أحمد &amp; مريم<small className="text-(--mute) block font-[family-name:var(--naskh)] text-[13px] font-normal">١٢٨ صورة · ١٤ فيديو · ٣٧ تهنئة</small></div>
            <button className="dlall [background:linear-gradient(rgb(212,180,122),rgb(179,141,82))] rounded-[12px] text-[#fffaf0] cursor-pointer text-[14px]! font-bold! [border:0px] [font:inherit]" type="button" id="dlDemo" onClick={() => { setDownloadNote(true); window.setTimeout(() => setDownloadNote(false), 2600); }}>{downloadNote ? "✓ ده مثال — في ألبومك هيتنزل كله" : "⬇️ نزّلي الكل"}</button>
          </div>
          <div className="tabs flex gap-[8px] overflow-x-auto [scrollbar-width:none]" id="tabs">
            <button type="button" className={filter === "all" ? ON_TAB : OFF_TAB} onClick={() => setFilter("all")}>الكل</button>
            <button type="button" className={filter === "p" ? ON_TAB : OFF_TAB} onClick={() => setFilter("p")}>الصور</button>
            <button type="button" className={filter === "v" ? ON_TAB : OFF_TAB} onClick={() => setFilter("v")}>الفيديوهات</button>
            <button type="button" className={filter === "m" ? ON_TAB : OFF_TAB} onClick={() => setFilter("m")}>التهاني</button>
          </div>
          <div className="ag grid grid-cols-[repeat(3,1fr)] [@media(max-width:600px)]:grid-cols-[repeat(3,1fr)]" id="ag">
            <div hidden={!shows("p")} className="x aspect-square rounded-[14px] overflow-hidden relative" style={{ backgroundImage: "url(\"/site-assets/50bfe515b7335f5c.webp\")" }}>
              <span className="by [background:linear-gradient(transparent,rgba(30,28,20,0.6))] text-white text-[11.5px] top-auto right-0 bottom-0 left-0 absolute">من خالتو سهير</span>
            </div>
            <div hidden={!shows("v")} className="x aspect-square rounded-[14px] overflow-hidden relative" style={{ backgroundImage: "url(\"/site-assets/7e0ea5d5f97aba30.webp\")" }}>
              <span className="pl bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffd9] rounded-[50%] text-(--olive) text-[14px] h-[38px] left-1/2 place-items-center absolute top-1/2 w-[38px]">▶</span>
              <span className="by [background:linear-gradient(transparent,rgba(30,28,20,0.6))] text-white text-[11.5px] top-auto right-0 bottom-0 left-0 absolute">من كريم</span>
            </div>
            <div hidden={!shows("p")} className="x aspect-square rounded-[14px] overflow-hidden relative" style={{ backgroundImage: "url(\"/site-assets/51c9fe94672a8665.webp\")" }}>
              <span className="by [background:linear-gradient(transparent,rgba(30,28,20,0.6))] text-white text-[11.5px] top-auto right-0 bottom-0 left-0 absolute">من سلمى</span>
            </div>
            <div hidden={!shows("m")} className="m aspect-auto [background:linear-gradient(160deg,rgb(253,246,239),rgb(246,233,225))] rounded-[14px] [box-shadow:rgb(240,220,207)_0px_0px_0px_1px_inset] flex-col text-[14px] col-start-1 col-end-[-1] justify-between leading-[1.8] min-h-full">
              <span>«ربنا يسعدكم ويتمم بخير، كانت ليلة من أحلى ليالي العمر 🤍»</span>
              <b className="text-[12.5px]">— نور، صاحبة العروسة</b>
            </div>
            <div hidden={!shows("p")} className="x aspect-square rounded-[14px] overflow-hidden relative" style={{ backgroundImage: "url(\"/site-assets/ee496d4027bb6f8c.webp\")" }}>
              <span className="by [background:linear-gradient(transparent,rgba(30,28,20,0.6))] text-white text-[11.5px] top-auto right-0 bottom-0 left-0 absolute">من عمو حسن</span>
            </div>
            <div hidden={!shows("v")} className="x aspect-square rounded-[14px] overflow-hidden relative" style={{ backgroundImage: "url(\"/site-assets/50bfe515b7335f5c.webp\")", backgroundPosition: "50% 20%" } as CSSProperties}>
              <span className="pl bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffd9] rounded-[50%] text-(--olive) text-[14px] h-[38px] left-1/2 place-items-center absolute top-1/2 w-[38px]">▶</span>
              <span className="by [background:linear-gradient(transparent,rgba(30,28,20,0.6))] text-white text-[11.5px] top-auto right-0 bottom-0 left-0 absolute">من ياسمين</span>
            </div>
            <div hidden={!shows("p")} className="x aspect-square rounded-[14px] overflow-hidden relative" style={{ backgroundImage: "url(\"/site-assets/7e0ea5d5f97aba30.webp\")", backgroundPosition: "50% 30%" } as CSSProperties}>
              <span className="by [background:linear-gradient(transparent,rgba(30,28,20,0.6))] text-white text-[11.5px] top-auto right-0 bottom-0 left-0 absolute">من ماما</span>
            </div>
            <div hidden={!shows("m")} className="m aspect-auto [background:linear-gradient(160deg,rgb(253,246,239),rgb(246,233,225))] rounded-[14px] [box-shadow:rgb(240,220,207)_0px_0px_0px_1px_inset] flex-col text-[14px] col-start-1 col-end-[-1] justify-between leading-[1.8] min-h-full">
              <span>«ألف مبروك يا أحمد! أخيرًا 😂 ربنا يجعلها بداية كل خير.»</span>
              <b className="text-[12.5px]">— محمود، صاحب العريس</b>
            </div>
          </div>
          <div className="lockline items-center text-(--sage2) flex text-[13.5px] gap-[8px] justify-center">🔒 الضيوف بيرفعوا بس، ومحدش منهم يقدر يشوف الألبوم · <span className="[color:var(--mute)]">مثال توضيحي</span></div>
        </div>
      </div>
    </section>
  );
}

function ImportedSection5() {
  return (
    <section className="s" id="features">
      <div className="in max-w-[1080px]">
        <div className="h rv on max-w-[620px]">
          <div className="k text-(--gold2) font-[family-name:var(--latin)] text-[15px] italic tracking-[3px]">Everything included</div>
          <h2 className="text-(--olive) font-[family-name:var(--ruq)] leading-[1.35]">كل اللي محتاجاه</h2>
          <div className="orn items-center text-(--gold) flex gap-[10px] justify-center">✦</div>
        </div>
        <div className="feat grid">
          <div className="fe top rv on bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[18px] [box-shadow:rgba(195,160,102,0.45)_0px_0px_0px_1.5px_inset] sticky top-0 z-20 [backdrop-filter:blur(10px)] [border-bottom:1px_solid_rgba(195,160,102,0.22)]">
            <i className="text-[22px] not-italic">📱</i>
            <b className="block [@media(max-width:520px)]:text-[15px]">رفع في ثواني</b>
            <span className="text-(--mute) [@media(max-width:520px)]:leading-[1.7]">من غير تطبيق ولا تسجيل، من أي موبايل.</span>
          </div>
          <div className="fe top rv on bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[18px] [box-shadow:rgba(195,160,102,0.45)_0px_0px_0px_1.5px_inset] sticky top-0 z-20 [backdrop-filter:blur(10px)] [border-bottom:1px_solid_rgba(195,160,102,0.22)]">
            <i className="text-[22px] not-italic">🔒</i>
            <b className="block [@media(max-width:520px)]:text-[15px]">خصوصية كاملة</b>
            <span className="text-(--mute) [@media(max-width:520px)]:leading-[1.7]">ألبوم مقفول، محدش يشوفه غيركم.</span>
          </div>
          <div className="fe top rv on bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[18px] [box-shadow:rgba(195,160,102,0.45)_0px_0px_0px_1.5px_inset] sticky top-0 z-20 [backdrop-filter:blur(10px)] [border-bottom:1px_solid_rgba(195,160,102,0.22)]">
            <i className="text-[22px] not-italic">⬇️</i>
            <b className="block [@media(max-width:520px)]:text-[15px]">نزّلي كل حاجة</b>
            <span className="text-(--mute) [@media(max-width:520px)]:leading-[1.7]">صورة صورة، أو الألبوم كله مرة واحدة.</span>
          </div>
          <div className="fe top rv on bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[18px] [box-shadow:rgba(195,160,102,0.45)_0px_0px_0px_1.5px_inset] sticky top-0 z-20 [backdrop-filter:blur(10px)] [border-bottom:1px_solid_rgba(195,160,102,0.22)]">
            <i className="text-[22px] not-italic">🖨️</i>
            <b className="block [@media(max-width:520px)]:text-[15px]">كارت QR جاهز للطباعة</b>
            <span className="text-(--mute) [@media(max-width:520px)]:leading-[1.7]">بأساميكم وبجودة عالية.</span>
          </div>
          <div className="fe sm rv on bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[18px] [box-shadow:rgba(195,160,102,0.22)_0px_0px_0px_1px_inset]">
            <i className="text-[22px] not-italic">🎬</i>
            <b className="block text-[15px]">صور وفيديوهات</b>
            <span className="text-(--mute) [@media(max-width:520px)]:leading-[1.7]">٣ جيجا للألبوم، والفيديو لحد ٥٠ ميجا.</span>
          </div>
          <div className="fe sm rv on bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[18px] [box-shadow:rgba(195,160,102,0.22)_0px_0px_0px_1px_inset]">
            <i className="text-[22px] not-italic">🗑️</i>
            <b className="block text-[15px]">إنتي المتحكمة</b>
            <span className="text-(--mute) [@media(max-width:520px)]:leading-[1.7]">امسحي أي صورة، واقفلي الرفع وقت ما تحبي.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSection6() {
  return (
    <section className="s [background:radial-gradient(70%_70%_at_50%_0,#fff8ee,transparent),linear-gradient(180deg,var(--ivory),#f1e7da)]" id="price">
      <div className="in max-w-[1080px]">
        <div className="h rv on max-w-[620px]">
          <div className="k text-(--gold2) font-[family-name:var(--latin)] text-[15px] italic tracking-[3px]">Pricing</div>
          <h2 className="text-(--olive) font-[family-name:var(--ruq)] leading-[1.35]">السعر</h2>
          <p className="text-(--mute)">دفعة واحدة، من غير اشتراك.</p>
          <div className="orn items-center text-(--gold) flex gap-[10px] justify-center">✦</div>
        </div>
        <div className="pw grid gap-[20px] max-w-[820px]">
          <div className="pc main rv on [background:linear-gradient(170deg,rgb(90,44,54),rgb(74,38,45))] rounded-[26px] [box-shadow:rgba(50,25,30,0.75)_0px_30px_50px_-26px] text-[#f6ecd8] relative text-center">
            <span className="bd [background:linear-gradient(rgb(216,185,127),rgb(176,138,78))] rounded-[30px] text-[#fffaf0] text-[12.5px] font-bold left-1/2 absolute top-[-13px] whitespace-nowrap">ألبوم الذكريات</span>
            <h3 className="text-[#fff6e2] text-[19px]">ألبوم الذكريات لوحده</h3>
            <div className="amt text-[#e7cf9c] font-[family-name:var(--latin)] text-[62px] font-semibold leading-[1.1]">
              <span className="pr">٣٩٩</span>
              <small className="font-[family-name:var(--naskh)] text-[17px] font-medium">جنيه</small>
            </div>
            <div className="text-[14px] opacity-80">لو مش محتاجة دعوة — ويشتغل مع أي فرح</div>
            <ul className="grid text-[15px] gap-[8px] list-none text-right">
              <li>صفحة رفع باسم العروسين</li>
              <li>كارت QR جاهز للطباعة</li>
              <li>صور وفيديوهات وتهاني</li>
              <li>ألبوم خاص بكود + تنزيل الكل</li>
            </ul>
            <a className="b1 items-center [background:linear-gradient(rgb(216,185,127),rgb(176,138,78))] rounded-[16px] [box-shadow:rgba(74,38,45,0.8)_0px_14px_28px_-14px] inline-flex text-[16.5px] font-bold gap-[8px] justify-center no-underline w-full" href="/memories/designs.html" id="orderBtn">اطلبي ألبومك</a>
          </div>
          <div className="pc rv on bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[26px] [box-shadow:rgba(80,62,30,0.6)_0px_26px_50px_-36px,rgba(195,160,102,0.3)_0px_0px_0px_1px_inset] relative text-center"><span className="bd [background:linear-gradient(rgb(216,185,127),rgb(176,138,78))] rounded-[30px] text-[#fffaf0] text-[12.5px] font-bold left-1/2 absolute top-[-13px] whitespace-nowrap">مع دعوة من رُوزا</span><h3 className="text-[19px]">مع دعوة من رُوزا</h3><div className="amt font-[family-name:var(--latin)] text-[62px] font-semibold leading-[1.1]"><span className="plus text-(--gold2) text-[0.6em] [vertical-align:0.35em]">+</span><span className="pa">٢٤٩</span><small className="font-[family-name:var(--naskh)] text-[17px] font-medium">جنيه</small></div><div className="text-[14px] opacity-80"><b>سعر إضافة</b> على دعوة من رُوزا، مش سعر ألبوم لوحده</div><div className="ex bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f6efe2] rounded-[12px] text-(--ink) text-[14px]">مثال: دعوة فاخرة <b>١٥٠</b> + الألبوم <b>٢٤٩</b> = <b>٣٩٩ جنيه</b></div><ul className="grid text-[15px] gap-[8px] list-none text-right"><li>كل مميزات الألبوم</li><li>الكارت بنفس ألوان دعوتك</li><li>كل حاجة من نفس الحساب</li></ul><a className="b2 items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[16px] [box-shadow:rgba(148,86,99,0.6)_0px_0px_0px_1.5px_inset] inline-flex text-[16.5px] font-bold gap-[8px] justify-center no-underline w-full" href="https://wa.me/201060692738?text=%D8%A3%D9%87%D9%84%D9%8B%D8%A7%20%D8%B1%D9%8F%D9%88%D8%B2%D8%A7%20%F0%9F%A4%8D%20%D8%B9%D8%A7%D9%8A%D8%B2%D8%A9%20%D8%A3%D8%B6%D9%8A%D9%81%20%D8%A3%D9%84%D8%A8%D9%88%D9%85%20%D8%A7%D9%84%D8%B0%D9%83%D8%B1%D9%8A%D8%A7%D8%AA%20(%D9%A2%D9%A4%D9%A9%20%D8%AC%D9%86%D9%8A%D9%87)%20%D8%B9%D9%84%D9%89%20%D8%AF%D8%B9%D9%88%D8%AA%D9%8A" rel="noopener" target="_blank">ضيفيه على دعوتك · واتساب</a><a className="pl2 block text-[13.5px] text-center underline underline-offset-4" href="/#designs">لسه ما اخترتيش دعوة؟ شوفي التصميمات</a></div>
        </div>
        <p className="pnote text-(--mute) text-[14.5px] max-w-[520px] text-center">الدفع بفودافون كاش، والألبوم بيتفعّل بعد تأكيد التحويل خلال ٢٤ ساعة. وعندك سؤال؟ <a className="no-underline [font-weight:700]" style={{ color: "var(--gold2)" }} href="https://wa.me/201060692738?text=%D8%A3%D9%87%D9%84%D9%8B%D8%A7%20%D8%B1%D9%8F%D9%88%D8%B2%D8%A7%20%F0%9F%A4%8D%20%D8%B9%D9%86%D8%AF%D9%8A%20%D8%B3%D8%A4%D8%A7%D9%84%20%D8%B9%D9%86%20%D8%A3%D9%84%D8%A8%D9%88%D9%85%20%D8%A7%D9%84%D8%B0%D9%83%D8%B1%D9%8A%D8%A7%D8%AA">كلّمينا على واتساب</a></p>
        <div className="fg-sw hidden! items-center flex text-[13px] gap-[6px] justify-center opacity-85">
          <span>🌍 الأسعار لـ</span>
          <div>
            
            <select className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-transparent border border-solid border-[#0000002e] rounded-[99px] text-[13px] [color:inherit] [font-family:inherit] [font-feature-settings:inherit] [font-kerning:inherit] [font-language-override:inherit] [font-optical-sizing:inherit] [font-size-adjust:inherit] [font-stretch:inherit] [font-style:inherit] [font-variant:inherit] [font-variation-settings:inherit] [font-weight:inherit] [line-height:inherit]" aria-label="الدولة" tabIndex={-1} defaultValue="US">
              <option value="EG">مصر</option>
              <option value="SA">السعودية</option>
              <option value="AE">الإمارات</option>
              <option value="KW">الكويت</option>
              <option value="QA">قطر</option>
              <option value="BH">البحرين</option>
              <option value="OM">عُمان</option>
              <option value="JO">الأردن</option>
              <option value="GB">بريطانيا</option>
              <option value="EU">أوروبا</option>
              <option value="US">أمريكا</option>
              <option value="CA">كندا</option>
              <option value="AU">أستراليا</option>
              <option value="XX">دولة تانية</option>
            </select>
            
          </div>
        </div>
        <p />
      </div>
    </section>
  );
}

function ImportedSection7() {
  return (
    <section className="s" id="faq">
      <div className="in max-w-[1080px]">
        <div className="h rv on max-w-[620px]">
          <div className="k text-(--gold2) font-[family-name:var(--latin)] text-[15px] italic tracking-[3px]">FAQ</div>
          <h2 className="text-(--olive) font-[family-name:var(--ruq)] leading-[1.35]">أسئلة بتتسأل كتير</h2>
          <div className="orn items-center text-(--gold) flex gap-[10px] justify-center">✦</div>
        </div>
        <div className="faq grid gap-[10px] max-w-[760px]">
          <details className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[16px] [box-shadow:rgba(195,160,102,0.22)_0px_0px_0px_1px_inset]">
            <summary className="cursor-pointer font-semibold gap-[10px] justify-between list-none">الضيوف محتاجين ينزّلوا تطبيق؟</summary>
            <p className="text-(--ink) text-[15px]">لا خالص. بيمسحوا الكود بكاميرا الموبايل، والصفحة بتفتح على طول ويرفعوا.</p>
          </details>
          <details className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[16px] [box-shadow:rgba(195,160,102,0.22)_0px_0px_0px_1px_inset]">
            <summary className="cursor-pointer font-semibold gap-[10px] justify-between list-none">حد من الضيوف يقدر يشوف صور غيره؟</summary>
            <p className="text-(--ink) text-[15px]">لا. الضيف بيرفع بس، والألبوم نفسه مقفول بكود ما بيوصلش غير للعروسين.</p>
          </details>
          <details className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[16px] [box-shadow:rgba(195,160,102,0.22)_0px_0px_0px_1px_inset]">
            <summary className="cursor-pointer font-semibold gap-[10px] justify-between list-none">في حد لحجم الفيديو؟</summary>
            <p className="text-(--ink) text-[15px]">أيوه، الفيديو الواحد لحد ٥٠ ميجا (حوالي دقيقة بجودة الموبايل العادية). لو أكبر، الصفحة بتقول للضيف يقصّه من الاستوديو بتاع موبايله ويرفعه تاني.</p>
          </details>
          <details className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[16px] [box-shadow:rgba(195,160,102,0.22)_0px_0px_0px_1px_inset]">
            <summary className="cursor-pointer font-semibold gap-[10px] justify-between list-none">الألبوم بيفضل لحد إمتى؟</summary>
            <p className="text-(--ink) text-[15px]">الألبوم بيفضل متاح ٦ شهور من تاريخ الفرح، وده وقت كفاية تنزّلي فيه كل حاجة. وقبل ما المدة تخلص بنفكّرك.</p>
          </details>
          <details className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[16px] [box-shadow:rgba(195,160,102,0.22)_0px_0px_0px_1px_inset]">
            <summary className="cursor-pointer font-semibold gap-[10px] justify-between list-none">ينفع أستخدمه في خطوبة أو سبوع أو عيد ميلاد؟</summary>
            <p className="text-(--ink) text-[15px]">أيوه طبعًا، أي مناسبة عايزة تجمعي صورها في مكان واحد.</p>
          </details>
          <details className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--paper) rounded-[16px] [box-shadow:rgba(195,160,102,0.22)_0px_0px_0px_1px_inset]">
            <summary className="cursor-pointer font-semibold gap-[10px] justify-between list-none">ينفع آخده لو دعوتي مش من رُوزا؟</summary>
            <p className="text-(--ink) text-[15px]">أيوه، الألبوم منتج لوحده ويشتغل مع أي فرح.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
