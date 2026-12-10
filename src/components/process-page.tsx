"use client";

import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ShopFloor } from "@/components/shop-floor";
import { useI18n } from "@/lib/i18n";
import { steps } from "@/lib/steps";

const rows = {
  en: [
    ["Dot shape", "Diamond, fixed", "Square, round, hexagon or a custom security dot"],
    ["Cell section", "Wide top, narrow V bottom. Ink releases less easily", "Smooth U-shaped wall. Ink transfers more evenly"],
    ["Solid coverage", "Lower volume on large solids", "Cells can be deepened for stronger metallic and solid ink"],
    ["Ink", "Baseline", "About 10–15% less ink at the same print density"],
    ["Wear", "The opening narrows and colour shifts sooner", "The U stays more stable, with less colour drift on a long run"],
  ],
  ar: [
    ["شكل النقطة", "ماسي، ثابت", "مربع أو دائري أو سداسي أو نقطة أمنية خاصة"],
    ["مقطع الخلية", "فتحة واسعة وقاع V ضيق. تحرير الحبر أصعب", "جدار U أملس. انتقال الحبر أكثر انتظاماً"],
    ["التغطية المصمتة", "حجم أقل على المساحات الكبيرة", "يمكن تعميق الخلايا لحبر معدني ومصمت أقوى"],
    ["الحبر", "خط الأساس", "حبر أقل بنحو 10–15% عند كثافة الطباعة نفسها"],
    ["التآكل", "تضيق الفتحة ويزيح اللون أبكر", "شكل U أثبت، وانحراف لون أقل على الإنتاج الطويل"],
  ],
};

const laserUses = {
  en: [
    "High-end tobacco, wine-box, pharmaceutical and cosmetic packaging",
    "Securities, anti-counterfeit tickets, lottery and embossing rollers",
    "Large solids, metallic ink, matte and high-opacity work",
    "Million-metre flexible packaging runs",
    "Jobs that need microtext, fine gradients and hidden security patterns",
  ],
  ar: [
    "تغليف التبغ وعلب النبيذ والدواء ومستحضرات التجميل عالي المستوى",
    "الأوراق المالية وتذاكر مكافحة التقليد واليانصيب وأسطوانات النقش",
    "المساحات الكبيرة والحبر المعدني والمطفي والعالي التغطية",
    "إنتاج تغليف مرن بملايين الأمتار",
    "الأعمال التي تحتاج نصاً دقيقاً وتدرجات ناعمة ونقشاً أمنياً مخفياً",
  ],
};

export function ProcessPage() {
  const { lang } = useI18n();
  const ar = lang === "ar";

  return (
    <article className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-14">
      <Breadcrumbs
        items={[
          { href: "/", en: "Home", ar: "الرئيسية" },
          { en: "Process", ar: "طريقة العمل" },
        ]}
      />
      <p className="eyebrow mt-6">{ar ? "طريقة العمل" : "How a cylinder moves"}</p>
      <h1 className="font-display mt-3 max-w-3xl">
        {ar ? "من ملف التصميم إلى بروفة يمكن توقيعها." : "From a design file to a proof you can sign."}
      </h1>
      <p className="mt-5 max-w-2xl leading-7 text-muted">
        {ar
          ? "هذه مراحل مصنع أم القيوين كما ينشرها: اللون، الخراطة، الطلاء، حفر HELL، حفر الليزر، ثم الجودة قبل البروفة."
          : "These are the published stages: colour, turning, plating, HELL engraving, laser gravure, then quality control before the proof."}
      </p>
      <p className="mt-3 text-sm">
        <Link href="/process/quality-control" className="text-blue">
          {ar ? "مراقبة الجودة ضمن هذه المراحل" : "Quality control"}
        </Link>
      </p>
      <div className="mt-12">
        <ShopFloor variant="inline" includeStore />
      </div>
      <ol className="mt-12">
        {steps.map((step, index) => (
          <li key={step.slug} className="grid gap-3 border-t border-ink py-6 md:grid-cols-12">
            <span className="font-display text-3xl text-blue md:col-span-2">0{index + 1}</span>
            <h2 className="text-2xl md:col-span-3">
              <Link href={`/process/${step.slug}`} className="hover:text-blue">
                {step.title[lang]}
              </Link>
            </h2>
            <p className="leading-7 text-muted md:col-span-7">{step.body[lang]}</p>
          </li>
        ))}
      </ol>

      <section className="mt-16">
        <h2 className="font-display">{ar ? "الليزر مقابل الحفر الكهربائي" : "Laser and electromechanical engraving"}</h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
          {ar
            ? "الخلية الكهربائية على شكل V تفقد حجماً حين تتآكل الفتحة. خلية الليزر على شكل U تبقي مساحة الفتحة أثبت على الإنتاج الطويل."
            : "A V-shaped cell loses ink volume as the opening wears. A U-shaped laser cell keeps a more stable opening through a long print run."}
        </p>
        <div className="mt-6 overflow-x-auto border border-line">
          <table className="w-full min-w-[640px] border-collapse text-start text-sm">
            <caption className="border-b border-line bg-field px-4 py-3 text-start text-base">
              {ar ? "فرق بنية الخلية" : "How the cell is built"}
            </caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="px-4 py-3 text-start font-medium">
                  {ar ? "البند" : "Item"}
                </th>
                <th scope="col" className="px-4 py-3 text-start font-medium">
                  {ar ? "حفر كهربائي (خلية V)" : "Electro engraving (V-cell)"}
                </th>
                <th scope="col" className="px-4 py-3 text-start font-medium">
                  {ar ? "حفر ليزر (خلية U)" : "Laser gravure (U-cell)"}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows[lang].map((row) => (
                <tr key={row[0]} className="border-b border-line last:border-b-0">
                  <th scope="row" className="px-4 py-3 text-start font-medium">
                    {row[0]}
                  </th>
                  <td className="px-4 py-3 text-muted">{row[1]}</td>
                  <td className="px-4 py-3 text-muted">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm">
          <Link href="/blog/laser-vs-electro" className="text-blue">
            {ar ? "اقرأ مقال الليزر مقابل الحفر الكهربائي" : "Read the Laser vs electro article"} →
          </Link>
        </p>
        <p className="mt-3 text-xs leading-5 text-muted">
          {ar
            ? "أرقام توفير الحبر والمتانة من مقارنة المصنع المنشورة، عند كثافة طباعة واحدة وسمك كروم متقارب. حفر الليزر عملية أعلى تكلفة، وتُختار حين يغلب أثر الطباعة أو الحماية أو التوفير أو ثبات الإنتاج الطويل."
            : "The ink and durability figures are the published comparison, at equal print density and a comparable chrome thickness. Laser gravure costs more to make, and it is chosen when print effect, protection, ink saving or long-run stability carry the job."}
        </p>
      </section>

      <section className="mt-16">
        <h2 className="font-display">{ar ? "متى يصنع الليزر الفرق" : "When laser gravure earns its place"}</h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {laserUses[lang].map((item) => (
            <li key={item} className="border border-line bg-white px-4 py-3 text-sm leading-6">
              {item}
            </li>
          ))}
        </ul>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(ar
            ? [
                ["0.05 مم", "خطوط أمنية ونص دقيق وتدرجات بلا حافة منشورة"],
                ["200+ خط/سم", "تسطير أعلى مع زاوية ونقطة تُحددان للعمل"],
                ["+30%", "متانة طباعة أعلى في موجز المصنع عند سمك كروم متقارب"],
                ["10–15%", "توفير حبر وطاقة تجفيف أقل عند الكثافة نفسها"],
              ]
            : [
                ["0.05 mm", "Security lines, microtext and gradients without a serrated edge"],
                ["200+ L/cm", "Higher screens, with angle and dot set for the job"],
                ["30%+", "Higher print durability in the published brief, at a comparable chrome thickness"],
                ["10–15%", "Less ink, and less drying energy, at the same density"],
              ]
          ).map(([figure, body]) => (
            <li key={figure} className="bg-field p-5">
              <p className="font-display text-3xl">{figure}</p>
              <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
            </li>
          ))}
        </ul>
      </section>

      <Link href="/contact" className="btn btn-ink mt-12">
        {ar ? "ابدأ طلباً" : "Start a job"}
      </Link>
    </article>
  );
}
