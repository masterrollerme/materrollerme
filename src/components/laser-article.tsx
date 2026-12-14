"use client";

import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { useI18n } from "@/lib/i18n";

const rows = {
  en: [
    ["Dot shape", "Diamond, fixed by the stylus", "Square, round, hexagon, or a custom security dot"],
    ["Cell section", "Wide top and a narrow V bottom, so ink releases less easily", "Smooth U-shaped wall, so ink transfers more evenly"],
    ["Solid coverage", "Lower ink volume on large solids", "Cells can be deepened for stronger metallic and solid ink"],
    ["Ink", "The baseline for the job", "About 10–15% less ink at the same print density"],
    ["Wear", "The opening narrows and colour shifts sooner", "The U stays more stable, with less colour drift on a long run"],
  ],
  ar: [
    ["شكل النقطة", "ماسي، تثبته الإبرة", "مربع أو دائري أو سداسي أو نقطة أمنية خاصة"],
    ["مقطع الخلية", "فتحة واسعة وقاع V ضيق، فتحرير الحبر أصعب", "جدار U أملس، فانتقال الحبر أكثر انتظاماً"],
    ["التغطية المصمتة", "حجم حبر أقل على المساحات الكبيرة", "يمكن تعميق الخلايا لحبر معدني ومصمت أقوى"],
    ["الحبر", "خط الأساس للطلب", "حبر أقل بنحو 10–15% عند كثافة الطباعة نفسها"],
    ["التآكل", "تضيق الفتحة ويزيح اللون أبكر", "شكل U أثبت، وانحراف اللون أقل على الإنتاج الطويل"],
  ],
};

export function LaserArticle() {
  const { lang } = useI18n();
  const ar = lang === "ar";

  return (
    <article className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-14">
      <Breadcrumbs
        items={[
          { href: "/", en: "Home", ar: "الرئيسية" },
          { href: "/process", en: "Process", ar: "طريقة العمل" },
          { en: "Laser vs electro", ar: "الليزر والحفر الكهربائي" },
        ]}
      />
      <p className="eyebrow mt-6">{ar ? "مقارنة" : "Comparison"}</p>
      <h1 className="font-display mt-3 max-w-3xl">
        {ar ? "الليزر مقابل الحفر الكهروميكانيكي." : "Laser vs electromechanical gravure engraving."}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
        {ar
          ? "في مصنع أم القيوين، الحفر الكهربائي يقطع خلية على شكل V بإبرة ماسية. حفر الليزر يصوّر طبقة مقاومة ثم يحفر خلية على شكل U. الاختيار يتبع الحبر وطول الإنتاج والنقش، لا اسماً واحداً لكل الطلبات."
          : "In Umm Al Quwain, electro engraving cuts a V-shaped cell with a diamond stylus. Laser gravure images a resist and etches a U-shaped cell. The choice follows the ink, the length of the run and the artwork, rather than one method for every job."}
      </p>

      <figure className="mt-10 border border-line bg-white p-3">
        <Image
          src="/images/uae/dots.webp"
          alt={
            ar
              ? "خلايا الحفر الكهربائي الماسية إلى جانب خلايا الليزر، ومنها حرف عند 100 و400 خط في السنتيمتر"
              : "Electromechanical diamond cells beside laser cells, including a character at 100 and 400 lines per centimetre"
          }
          width={800}
          height={304}
          className="h-auto w-full"
          sizes="(min-width: 1152px) 1088px, 100vw"
        />
        <figcaption className="mt-3 text-xs leading-5 text-muted">
          {ar
            ? "اليسار حفر كهربائي. اليمين حفر ليزر، بدقة أعلى وحواف أنعم."
            : "Electro engraving is on the left. Laser gravure is on the right, at a higher screen and with a smoother edge."}
        </figcaption>
      </figure>

      <section className="mt-12">
        <h2 className="font-display text-3xl sm:text-4xl">{ar ? "كيف تُبنى الخلية" : "How the cell is built"}</h2>
        <div className="mt-6 overflow-x-auto border border-line">
          <table className="w-full min-w-[640px] border-collapse text-start text-sm">
            <caption className="sr-only">{ar ? "مقارنة الليزر والحفر الكهربائي" : "Laser gravure compared with electro engraving"}</caption>
            <thead>
              <tr className="border-b border-line bg-field">
                <th scope="col" className="px-4 py-3 text-start font-medium">
                  {ar ? "البند" : "Item"}
                </th>
                <th scope="col" className="px-4 py-3 text-start font-medium">
                  {ar ? "حفر كهربائي" : "Electro engraving"}
                </th>
                <th scope="col" className="px-4 py-3 text-start font-medium">
                  {ar ? "حفر ليزر" : "Laser gravure"}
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
        <p className="mt-3 text-xs leading-5 text-muted">
          {ar
            ? "أرقام الحبر والمتانة من مقارنة المصنع المنشورة، عند كثافة طباعة واحدة وسمك كروم متقارب. حفر الليزر أعلى تكلفة، ويُختار حين يغلب أثر الطباعة أو الحماية أو التوفير أو ثبات الإنتاج الطويل."
            : "The ink and durability figures are the published comparison, at equal print density and a comparable chrome thickness. Laser gravure costs more to make. It is used when print effect, protection, ink saving or long-run stability carry the job."}
        </p>
      </section>

      <section className="mt-14 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl">{ar ? "الحفر الكهربائي" : "Electro engraving"}</h2>
          <p className="mt-4 leading-7 text-muted">
            {ar
              ? "آلات HELL K5 Smart وHelioXtreme تحفر الخلية كهروميكانيكياً. CellEye يقيس حجم الخلية، وSprintEasy يعوّض تآكل الإبرة، فيبقى الحجم قابلاً للتكرار على الطلبات المعادة. HelioXtreme يصل إلى 540 خطاً في السنتيمتر وعمق حتى 100 ميكرومتر للشعارات والباركود والنص الدقيق."
              : "HELL K5 Smart and HelioXtreme machines cut the cell electromechanically. CellEye measures cell volume and SprintEasy compensates for stylus wear, so repeat orders hold the same volume. HelioXtreme reaches 540 lines per centimetre and depths up to 100 μm for logos, barcodes and microtext."}
          </p>
        </div>
        <div>
          <h2 className="font-display text-3xl sm:text-4xl">{ar ? "حفر الليزر" : "Laser gravure"}</h2>
          <p className="mt-4 leading-7 text-muted">
            {ar
              ? "الليزر يصوّر الطبقة المقاومة دون تلامس، ثم يكوّن الحفر خلية ملساء. الشكل والتسطير والزاوية لا تُحبس في الإبرة الماسية. يناسب ذلك خطوط 0.05 مم، والتدرجات، والنقش الأمني، والمساحات المعدنية، والإنتاج الطويل للتغليف المرن."
              : "The laser images a resist without contact, then etching forms a smooth cell. Shape, screen and angle are not locked to a diamond stylus. That suits 0.05 mm lines, gradients, security patterns, metallic solids and long flexible-packaging runs."}
          </p>
        </div>
      </section>

      <section className="mt-14 border-t border-line pt-10">
        <h2 className="font-display text-3xl sm:text-4xl">{ar ? "متى يُختار كل منهما" : "When each one is used"}</h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {(ar
            ? [
                "التغليف المرن المتكرر، حين يكون حجم الخلية الثابت هو المطلوب",
                "الملصقات الدوائية والباركود والنص الدقيق على HelioXtreme",
                "التبغ وعلب النبيذ ومستحضرات التجميل حين تقود التفاصيل أو الحبر المعدني",
                "التذاكر واليانصيب والنقش البارز والنقوش المخفية",
              ]
            : [
                "Repeat flexible packaging, when a stable cell volume is the point",
                "Pharmaceutical labels, barcodes and microtext on HelioXtreme",
                "Tobacco, wine-box and cosmetic packs when detail or metallic ink leads",
                "Tickets, lottery, embossing and hidden security patterns",
              ]
          ).map((item) => (
            <li key={item} className="border border-line bg-white px-4 py-3 text-sm leading-6">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link href="/process" className="btn btn-line">
          {ar ? "كل المراحل" : "The full process"}
        </Link>
        <Link href="/product/laser-gravure-cylinders" className="btn btn-line">
          {ar ? "أسطوانات الليزر" : "Laser gravure cylinders"}
        </Link>
        <Link href="/contact" className="btn btn-ink">
          {ar ? "اطلب أسطوانة" : "Request a cylinder"}
        </Link>
      </div>
    </article>
  );
}
