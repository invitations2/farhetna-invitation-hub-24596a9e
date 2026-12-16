import { useSiteLanguage } from "@/hooks/use-site-language";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/birthday.css?raw";

export const Route = createFileRoute("/birthday")({
  head: () => ({ meta: [{ title: "دعوات أعياد الميلاد · رُوزا" }, { name: "description", content: "دعوة عيد ميلاد تفاعلية بلينك واحد: بتتفتح بهدية أو شمعة، وفيها عدّ تنازلي وخريطة وتأكيد حضور. صمميها بنفسك وشوفيها قبل ما تدفعي." }, { property: "og:title", content: "دعوات أعياد الميلاد من رُوزا 🎂" }, { property: "og:description", content: "دعوة تفاعلية بلينك واحد لكل الضيوف، بتتفتح بهدية أو شمعة." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  staticData: { importedDocument: { html: { "dir": "rtl", "lang": "ar" }, body: {  } } },
  component: Index,
});

function Index() {
  useSiteLanguage();
  return (
    <>
      <style>{capturedCSS}</style>
      <header className="top items-center flex justify-between max-w-[980px]">
        <a className="logo text-(--olive) text-[30px] font-bold leading-none no-underline" href="/">رُوزا</a>
        <span className="tr items-center flex gap-[8px]">
          <button className="lng bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[99px] [box-shadow:rgba(109,55,66,0.3)_0px_0px_0px_1.5px_inset] text-(--olive) cursor-pointer h-[34px] tracking-[0.04em] w-[38px] [border:0px]" type="button" data-lang-btn="" aria-label="Switch to English" lang="en">EN</button>
          <a className="back rounded-[99px] [box-shadow:rgba(109,55,66,0.3)_0px_0px_0px_1.5px_inset] text-(--olive) text-[14px] no-underline" href="/">› كل الخدمات</a>
        </span>
      </header>
      <main className="wrap max-w-[980px]">
        <ImportedSectionBirthdayInvitations />
        <h2 className="text-(--ink) text-[34px] text-center">اختاري التصميم</h2>
        <p className="sub2 text-(--sub) text-center">افتحي أي تصميم وجربيه زي ما الضيوف هيشوفوه</p>
        <div className="designs grid gap-[14px] grid-cols-[1fr_1fr] max-w-[620px]"><a className="d bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[22px] [box-shadow:rgba(120,60,90,0.6)_0px_16px_34px_-24px] block overflow-hidden text-center no-underline [color:inherit]" href="/birthday-balloons/index.html"><img className="aspect-[9/13] block object-cover w-full" src="/site-assets/ecc0f04938131c88.webp" alt="تصميم Balloon Party" /><b className="block text-[17px]">Balloon Party</b><span className="text-(--sub) block text-[13px]">هدية بتتفتح وبالونات بتطير 🎈 للأطفال وللبهجة</span><em className="text-(--pink) block text-[24px] not-italic font-bold leading-[1.1]">١٠٠ جنيه</em><i className="text-(--pink) inline-block text-[13px] not-italic font-bold">جربيه ←</i></a><a className="d bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[22px] [box-shadow:rgba(120,60,90,0.6)_0px_16px_34px_-24px] block overflow-hidden text-center no-underline [color:inherit]" href="/birthday-gold/index.html"><img className="aspect-[9/13] block object-cover w-full" src="/site-assets/779980400c7d13f2.webp" alt="تصميم Golden Night" /><b className="block text-[17px]">Golden Night</b><span className="text-(--sub) block text-[13px]">تورتة شموعها بتنوّر ✨ شيك للكبار</span><em className="text-(--pink) block text-[24px] not-italic font-bold leading-[1.1]">١٠٠ جنيه</em><i className="text-(--pink) inline-block text-[13px] not-italic font-bold">جربيه ←</i></a></div>
        <h2 className="text-(--ink) text-[34px] text-center">الفاخرة ✨</h2>
        <p className="sub2 text-(--sub) text-center">Golden Spring و Golden Prime: لأعياد الميلاد الكبيرة والمفاجآت، بختم عليه السن، وقوس بالونات، و«رحلة العمر» بالصور، ورسايل الضيوف توصل لصاحب الحفلة بس 💌</p>
        <div className="designs grid gap-[14px] grid-cols-[1fr_1fr] max-w-[620px]"><a className="d bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[22px] [box-shadow:rgba(120,60,90,0.6)_0px_16px_34px_-24px] block overflow-hidden text-center no-underline [color:inherit]" href="/rabee-her/index.html"><img className="aspect-[9/13] block object-cover w-full" src="/site-assets/a446f0ad538f3045.webp" alt="تصميم Golden Spring" /><b className="block text-[17px]">Golden Spring</b><span className="text-(--sub) block text-[13px]">أخضر ودهبي 🌿 لعيد ميلادها</span><em className="text-(--pink) block text-[24px] not-italic font-bold leading-[1.1]">١٥٠ جنيه</em><i className="text-(--pink) inline-block text-[13px] not-italic font-bold">جربيه ←</i></a><a className="d bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[22px] [box-shadow:rgba(120,60,90,0.6)_0px_16px_34px_-24px] block overflow-hidden text-center no-underline [color:inherit]" href="/rabee-him/index.html"><img className="aspect-[9/13] block object-cover w-full" src="/site-assets/664078e1e3e89e2a.webp" alt="تصميم Golden Prime" /><b className="block text-[17px]">Golden Prime</b><span className="text-(--sub) block text-[13px]">كحلي ودهبي ✨ لعيد ميلاده</span><em className="text-(--pink) block text-[24px] not-italic font-bold leading-[1.1]">١٥٠ جنيه</em><i className="text-(--pink) inline-block text-[13px] not-italic font-bold">جربيه ←</i></a></div>
        <h2 className="text-(--ink) text-[34px] text-center">كل اللي في الدعوة</h2>
        <p className="sub2 text-(--sub) text-center">من غير تطبيق، بتفتح على أي موبايل</p>
        <div className="feat grid gap-[10px] max-w-[620px]">
          <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[18px] [box-shadow:rgba(120,60,90,0.6)_0px_10px_24px_-20px] text-center">
            <i className="block text-[28px] not-italic">🎁</i>
            <b className="block text-[15.5px]">فتحة مبهجة</b>
            <span className="text-(--sub) text-[13px]">هدية أو شمعة بتتلمس</span>
          </div>
          <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[18px] [box-shadow:rgba(120,60,90,0.6)_0px_10px_24px_-20px] text-center">
            <i className="block text-[28px] not-italic">⏳</i>
            <b className="block text-[15.5px]">عدّ تنازلي</b>
            <span className="text-(--sub) text-[13px]">لحد يوم الحفلة</span>
          </div>
          <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[18px] [box-shadow:rgba(120,60,90,0.6)_0px_10px_24px_-20px] text-center">
            <i className="block text-[28px] not-italic">📍</i>
            <b className="block text-[15.5px]">المكان والخريطة</b>
            <span className="text-(--sub) text-[13px]">بضغطة واحدة</span>
          </div>
          <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[18px] [box-shadow:rgba(120,60,90,0.6)_0px_10px_24px_-20px] text-center">
            <i className="block text-[28px] not-italic">✅</i>
            <b className="block text-[15.5px]">تأكيد الحضور</b>
            <span className="text-(--sub) text-[13px]">وتعرفي مين جاي</span>
          </div>
          <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[18px] [box-shadow:rgba(120,60,90,0.6)_0px_10px_24px_-20px] text-center">
            <i className="block text-[28px] not-italic">📸</i>
            <b className="block text-[15.5px]">صور</b>
            <span className="text-(--sub) text-[13px]">صورة رئيسية وألبوم صغير</span>
          </div>
          <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[18px] [box-shadow:rgba(120,60,90,0.6)_0px_10px_24px_-20px] text-center">
            <i className="block text-[28px] not-italic">🎵</i>
            <b className="block text-[15.5px]">مزيكا</b>
            <span className="text-(--sub) text-[13px]">«هابي بيرث داي» أو أغنيتك</span>
          </div>
        </div>
        <h2 className="text-(--ink) text-[34px] text-center">إزاي تطلبيها</h2>
        <ol className="steps list-none max-w-[520px] [counter-reset:s_0]">
          <li className="gap-[14px]">
            <div>
              <b className="block">اختاري التصميم واكتبي التفاصيل</b>
              <span className="text-(--sub) text-[14.5px]">الاسم، السن، الميعاد، المكان. وشوفي المعاينة قدامك.</span>
            </div>
          </li>
          <li className="gap-[14px]">
            <div>
              <b className="block">خدي اللينك وادفعي</b>
              <span className="text-(--sub) text-[14.5px]">حوّلي على فودافون كاش وارفعي صورة التحويل.</span>
            </div>
          </li>
          <li className="gap-[14px]">
            <div>
              <b className="block">ابعتيها لكل الضيوف</b>
              <span className="text-(--sub) text-[14.5px]">دعوتك جاهزة في دقايق، وتقدري تعدّليها لحد يوم الحفلة.</span>
            </div>
          </li>
        </ol>
        <section className="final bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[26px] [box-shadow:rgba(120,60,90,0.6)_0px_18px_40px_-28px] max-w-[620px] text-center">
          <h3 className="text-[30px]">يلا نحتفل 🎉</h3>
          <p className="sub2 text-(--sub) text-center">عندك سؤال؟ كلمينا على واتساب</p>
          <div className="cta items-center flex flex-col gap-[10px]"><a className="btn p items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--pink) rounded-[99px] [box-shadow:rgba(224,96,126,0.9)_0px_14px_28px_-14px] text-white inline-flex text-[17px] font-bold gap-[8px] h-[54px] justify-center min-w-[260px] no-underline" href="/studio.html#bd">ابدئي دعوتك دلوقتي</a><a className="btn g items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[99px] [box-shadow:inset_0_0_0_1.5px_var(--line)] text-(--ink) inline-flex text-[17px] font-bold gap-[8px] h-[54px] justify-center min-w-[260px] no-underline" href="https://wa.me/201060692738?text=%D8%A3%D9%87%D9%84%D9%8B%D8%A7%20%D8%B1%D9%8F%D9%88%D8%B2%D8%A7%20%F0%9F%8E%82%20%D8%B9%D9%86%D8%AF%D9%8A%20%D8%B3%D8%A4%D8%A7%D9%84%20%D8%B9%D9%86%20%D8%AF%D8%B9%D9%88%D8%A9%20%D8%B9%D9%8A%D8%AF%20%D8%A7%D9%84%D9%85%D9%8A%D9%84%D8%A7%D8%AF" rel="noopener" target="_blank">💬 واتساب</a></div>
        </section>
      </main>
      <footer className="text-(--sub) text-[13px] text-center">© رُوزا · <a className="text-(--olive) font-semibold no-underline" href="/">الصفحة الرئيسية</a></footer>
    </>
  );
}

function ImportedSectionBirthdayInvitations() {
  return (
    <section className="hero text-center">
      <div className="k bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[99px] [box-shadow:rgba(120,60,90,0.6)_0px_6px_18px_-12px] text-(--pink) inline-block text-[13px] tracking-[0.06em]">🎂 جديد في رُوزا</div>
      <h1 className="text-(--ink) text-[clamp(40px,11vw,64px)] leading-[1.2]">
        <b className="t-ar [font-weight:inherit]">دعوات <span className="text-(--pink)">أعياد الميلاد</span></b>
        <b className="t-en hidden [font-weight:inherit]">Birthday <span className="text-(--pink)">Invitations</span></b>
      </h1>
      <p className="text-(--sub) text-[17px] max-w-[520px]">دعوة تفاعلية بلينك واحد لكل الضيوف. بتتفتح بهدية أو شمعة، وفيها عدّ تنازلي وخريطة وتأكيد حضور.</p>
      <div className="cta items-center flex flex-col gap-[10px]"><a className="btn p items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--pink) rounded-[99px] [box-shadow:rgba(224,96,126,0.9)_0px_14px_28px_-14px] text-white inline-flex text-[17px] font-bold gap-[8px] h-[54px] justify-center min-w-[260px] no-underline" href="/studio.html#bd">صممي دعوة عيد الميلاد 🎈</a><span className="text-(--sub) text-[13.5px]">صمميها بنفسك وشوفيها كاملة قبل ما تدفعي</span><div className="fg-sw hidden! items-center flex text-[13px] gap-[6px] justify-center opacity-85"><span>🌍 الأسعار لـ</span><div><select className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-transparent border border-solid border-[#0000002e] rounded-[99px] text-[13px] [color:inherit] [font-family:inherit] [font-feature-settings:inherit] [font-kerning:inherit] [font-language-override:inherit] [font-optical-sizing:inherit] [font-size-adjust:inherit] [font-stretch:inherit] [font-style:inherit] [font-variant:inherit] [font-variation-settings:inherit] [font-weight:inherit] [line-height:inherit]" aria-label="الدولة" tabIndex={-1} defaultValue="US"><option value="EG">مصر</option><option value="SA">السعودية</option><option value="AE">الإمارات</option><option value="KW">الكويت</option><option value="QA">قطر</option><option value="BH">البحرين</option><option value="OM">عُمان</option><option value="JO">الأردن</option><option value="GB">بريطانيا</option><option value="EU">أوروبا</option><option value="US">أمريكا</option><option value="CA">كندا</option><option value="AU">أستراليا</option><option value="XX">دولة تانية</option></select></div></div></div>
    </section>
  );
}
