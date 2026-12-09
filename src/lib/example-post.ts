import type { Post } from "@/lib/posts";

export const examplePost: Post = {
  id: "guide",
  slug: "laser-vs-electro",
  title: "Laser vs electromechanical gravure engraving.",
  title_ar: "الليزر مقابل الحفر الكهروميكانيكي.",
  excerpt: "V-cells and U-cells, ink transfer, and when each method is used.",
  excerpt_ar: "الخلايا على شكل V وU، ونقل الحبر، ومتى يُستخدم كل أسلوب.",
  image: "/images/uae/dots.webp",
  published: true,
  created_at: "2026-11-25T00:00:00.000Z",
  updated_at: "2026-11-25T00:00:00.000Z",
  body: `In Umm Al Quwain, electro engraving cuts a V-shaped cell with a diamond stylus. Laser gravure images a resist and etches a U-shaped cell. The choice follows the ink, the length of the run and the artwork, rather than one method for every job.

HELL K5 Smart and HelioXtreme machines cut the cell electromechanically. CellEye measures cell volume and SprintEasy compensates for stylus wear, so repeat orders hold the same volume. HelioXtreme reaches 540 lines per centimetre and depths up to 100 μm for logos, barcodes and microtext.

The laser images a resist without contact, then etching forms a smooth cell. Shape, screen and angle are not locked to a diamond stylus. That suits 0.05 mm lines, gradients, security patterns, metallic solids and long flexible-packaging runs.

The published comparison, at equal print density and a comparable chrome thickness, is about 10–15% less ink with laser gravure. Laser gravure costs more to make. It is used when print effect, protection, ink saving or long-run stability carry the job.`,
  body_ar: `في مصنع أم القيوين، الحفر الكهربائي يقطع خلية على شكل V بإبرة ماسية. حفر الليزر يصوّر طبقة مقاومة ثم يحفر خلية على شكل U. الاختيار يتبع الحبر وطول الإنتاج والنقش، لا اسماً واحداً لكل الطلبات.

آلات HELL K5 Smart وHelioXtreme تحفر الخلية كهروميكانيكياً. CellEye يقيس حجم الخلية، وSprintEasy يعوّض تآكل الإبرة، فيبقى الحجم قابلاً للتكرار على الطلبات المعادة. HelioXtreme يصل إلى 540 خطاً في السنتيمتر وعمق حتى 100 ميكرومتر للشعارات والباركود والنص الدقيق.

الليزر يصوّر الطبقة المقاومة دون تلامس، ثم يكوّن الحفر خلية ملساء. الشكل والتسطير والزاوية لا تُحبس في الإبرة الماسية. يناسب ذلك خطوط 0.05 مم، والتدرجات، والنقش الأمني، والمساحات المعدنية، والإنتاج الطويل للتغليف المرن.

مقارنة المصنع المنشورة، عند كثافة طباعة واحدة وسمك كروم متقارب، هي حبر أقل بنحو 10–15% مع حفر الليزر. حفر الليزر أعلى تكلفة، ويُختار حين يغلب أثر الطباعة أو الحماية أو التوفير أو ثبات الإنتاج الطويل.`,
};
