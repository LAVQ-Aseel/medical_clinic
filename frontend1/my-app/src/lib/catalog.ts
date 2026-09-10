import type { Product, Service } from "./types";

export const brand = {
  pink: "#F7A8C4",
  mint: "#6EFB7B",
  name: "DermaCare",
};

export const fallbackServices: Service[] = [
  {
    services_id: 1,
    services_name: "استشارة جلدية",
    description:
      "تقييم شامل للبشرة وخطة علاج مخصصة مع طبيب الجلدية في أجواء العيادة.",
    price: 25,
    image_url: "/images/consultation.jpg",
  },
  {
    services_id: 2,
    services_name: "تنظيف البشرة العميق",
    description: "جلسة تنظيف طبي لإزالة الشوائب وتنقية المسام بلطف.",
    price: 45,
    image_url: "/images/facial-treatment.jpg",
  },
  {
    services_id: 3,
    services_name: "هيدرافيشل",
    description: "ترطيب عميق وتنشيط البشرة بجهاز HydraFacial.",
    price: 80,
    image_url: "/images/hydrofacialll.webp",
  },
  {
    services_id: 4,
    services_name: "ليزر تجديد البشرة",
    description: "جلسات ليزر لطيفة لتوحيد اللون وتحفيز الكولاجين.",
    price: 120,
    image_url: "/images/laser-skin.jpg",
  },
  {
    services_id: 5,
    services_name: "علاج حب الشباب",
    description: "بروتوكول طبي لحَب الشباب والندبات الخفيفة.",
    price: 60,
    image_url: "/images/acne-care.jpg",
  },
  {
    services_id: 6,
    services_name: "تقشير كيميائي لطيف",
    description: "تقشير طبي لتحسين الملمس والإشراق دون تهيج مفرط.",
    price: 70,
    image_url: "/images/facial-treatment.jpg",
  },
];

export const fallbackProducts: Product[] = [
  {
    product_id: 1,
    product_name: "سيروم فيتامين C",
    description: "مضاد أكسدة يومي لتوحيد اللون وإشراق البشرة.",
    price: 28,
    image_url: "/images/product-serum.jpg",
  },
  {
    product_id: 2,
    product_name: "كريم ترطيب عميق",
    description: "مرطب غني مناسب للبشرة الجافة والحساسة.",
    price: 22,
    image_url: "/images/product-cream.jpg",
  },
  {
    product_id: 3,
    product_name: "واقي شمس طبي SPF50",
    description: "حماية واسعة الطيف بملمس خفيف لا يترك لمعاناً.",
    price: 18,
    image_url: "/images/product-spf.jpg",
  },
  {
    product_id: 4,
    product_name: "مجموعة العناية اليومية",
    description: "سيروم + مرطب + واقي شمس بتركيبة العيادة.",
    price: 55,
    image_url: "/images/skincare-products.jpg",
  },
];

export const fallbackVideos = [
  {
    id: 1,
    title: "خطوات جلسة الهيدرافيشل لتنظيف البشرة",
    subtitle: "شاهد طريقة التنظيف العميق وضخ السيرومات المغذية",
    description:
      "تعتمد تقنية HydraFacial على إزالة الخلايا الميتة والشوائب واستبدالها بسيرومات حمض الهيالورونيك لمظهر يشع بالنضارة.",
    category: "تنظيف وترطيب",
    duration: "1:45",
    thumbnail: "/images/hydrofacialll.webp",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    featured: true,
  },
  {
    id: 2,
    title: "تقنية الليزر لتجديد وتوحيد لون البشرة",
    subtitle: "علاج لطيف بدون ألم لتوحيد لون البشرة وتحفيز الكولاجين",
    description:
      "استعراض لتقنيات الليزر المعتمدة في عيادة DermaCare لتحسين الملمس وتقليل المسامات تحت إشراف أخصائيين.",
    category: "علاج بالليزر",
    duration: "2:10",
    thumbnail: "/images/laser-skin.jpg",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    featured: true,
  },
  {
    id: 3,
    title: "الروتين اليومي الصحي للعناية بالبشرة",
    subtitle: "نصائح أطباء الجلدية للوقاية والترطيب اليومي",
    description:
      "شرح كامل للطريقة الصحيحة لاستخدام واقي الشمس، سيروم فيتامين C، والمرطبات وفقاً لنوع بشرتك.",
    category: "نصائح العيادة",
    duration: "3:05",
    thumbnail: "/images/consultation.jpg",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    featured: false,
  },
  {
    id: 4,
    title: "علاج وتصفية البشرة المعرضة لحب الشباب",
    subtitle: "بروتوكول طبي متكامل للسيطرة على الإفرازات والندبات",
    description:
      "توضيح مراحل التقشير الخفيف وتنقية البشرة الدهنية للحصول على ملمس ناعم وخالي من العيوب.",
    category: "علاج حب الشباب",
    duration: "2:30",
    thumbnail: "/images/acne-care.jpg",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
    featured: false,
  },
];

