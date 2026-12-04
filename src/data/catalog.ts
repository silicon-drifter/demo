// Sab kuch yahin se change hota hai: factory ka naam, number, city, articles.
// WhatsApp number country code ke saath, bina + ya space ke (91 + 10 digit).

export const company = {
  name: "Vardhman Footwear Exports",
  whatsapp: "919999999999",
  phoneDisplay: "+91 99999 99999",
  email: "sales@vardhmanfootwear.example",
  city: "Bahadurgarh, Haryana",
  address: "Plot 112, Industrial Area, Sector 17, Bahadurgarh, Haryana 124507",
  gstin: "06XXXXXXXXXXXXX",
  hours: "Mon to Sat, 10 AM to 7 PM",
  metrics: [
    { value: "50,000+", label: "Pairs per month capacity" },
    { value: "150+", label: "Active articles" },
    { value: "1 Carton", label: "Low MOQ (24 pairs)" },
  ],
};

export type CategoryId =
  | "mens-sports"
  | "eva-ortho"
  | "formal-casual"
  | "kids-school"
  | "ladies-sandals";

export const categories: { id: CategoryId | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "mens-sports", label: "Men's Sports" },
  { id: "eva-ortho", label: "EVA & Ortho Slippers" },
  { id: "formal-casual", label: "Formal & Casual PU" },
  { id: "kids-school", label: "Kids School Shoes" },
  { id: "ladies-sandals", label: "Ladies Sandals" },
];

export function categoryLabel(id: CategoryId): string {
  return categories.find((c) => c.id === id)?.label ?? id;
}

export type ShoeKind = "sports" | "slipper" | "formal" | "school" | "sandal";

export interface Product {
  code: string;
  name: string;
  category: CategoryId;
  kind: ShoeKind;
  tint: string; // 6-digit hex, shoe ka rang card par
  upper: string;
  sole: string;
  insole: string;
  sizeRun: string;
  sizeNote: string;
  colors: number;
  colorNames: string[];
  moq: string;
  packing: string;
  stock: "In Stock" | "Fast Dispatch";
}

export const products: Product[] = [
  {
    code: "VF-101",
    name: "Runner Mesh Sports Shoe",
    category: "mens-sports",
    kind: "sports",
    tint: "#2563eb",
    upper: "Air mesh with PU overlay",
    sole: "Phylon",
    insole: "Removable cushion insole",
    sizeRun: "6x10",
    sizeNote: "UK 6 to 10, 5 sizes",
    colors: 4,
    colorNames: ["Navy", "Grey", "Black", "Blue"],
    moq: "24 Pairs / 1 Carton",
    packing: "Single box, 24 pairs per carton",
    stock: "In Stock",
  },
  {
    code: "VF-104",
    name: "Stride Lite Walking Shoe",
    category: "mens-sports",
    kind: "sports",
    tint: "#0f766e",
    upper: "Knitted fabric",
    sole: "Phylon",
    insole: "EVA insole",
    sizeRun: "6x9",
    sizeNote: "UK 6 to 9, 4 sizes",
    colors: 3,
    colorNames: ["Teal", "Black", "Dark Grey"],
    moq: "24 Pairs / 1 Carton",
    packing: "Single box, 24 pairs per carton",
    stock: "Fast Dispatch",
  },
  {
    code: "VF-212",
    name: "Ortho Care Doctor Slipper",
    category: "eva-ortho",
    kind: "slipper",
    tint: "#7c3aed",
    upper: "Soft EVA strap",
    sole: "EVA (contour footbed)",
    insole: "Moulded arch support",
    sizeRun: "6x10",
    sizeNote: "UK 6 to 10, 5 sizes",
    colors: 5,
    colorNames: ["Black", "Brown", "Blue", "Maroon", "Grey"],
    moq: "60 Pairs / 1 Carton",
    packing: "Polybag, 60 pairs per carton",
    stock: "In Stock",
  },
  {
    code: "VF-215",
    name: "Cloud Flip Flop",
    category: "eva-ortho",
    kind: "slipper",
    tint: "#ea580c",
    upper: "Soft EVA strap",
    sole: "EVA (single piece)",
    insole: "Textured footbed",
    sizeRun: "6x10",
    sizeNote: "UK 6 to 10, 5 sizes",
    colors: 6,
    colorNames: ["Orange", "Blue", "Black", "Green", "Grey", "Red"],
    moq: "72 Pairs / 1 Carton",
    packing: "Polybag, 72 pairs per carton",
    stock: "Fast Dispatch",
  },
  {
    code: "VF-308",
    name: "Derby Formal Lace-up",
    category: "formal-casual",
    kind: "formal",
    tint: "#78350f",
    upper: "Synthetic PU leather",
    sole: "TPR",
    insole: "PU lined, cushioned",
    sizeRun: "6x10",
    sizeNote: "UK 6 to 10, 5 sizes",
    colors: 2,
    colorNames: ["Black", "Brown"],
    moq: "24 Pairs / 1 Carton",
    packing: "Single box, 24 pairs per carton",
    stock: "Fast Dispatch",
  },
  {
    code: "VF-312",
    name: "Casual Loafer",
    category: "formal-casual",
    kind: "formal",
    tint: "#92400e",
    upper: "Synthetic PU leather",
    sole: "TPR",
    insole: "Soft PU insole",
    sizeRun: "6x10",
    sizeNote: "UK 6 to 10, 5 sizes",
    colors: 3,
    colorNames: ["Tan", "Black", "Brown"],
    moq: "24 Pairs / 1 Carton",
    packing: "Single box, 24 pairs per carton",
    stock: "In Stock",
  },
  {
    code: "VF-405",
    name: "Scholar Velcro School Shoe",
    category: "kids-school",
    kind: "school",
    tint: "#1e293b",
    upper: "PU, scuff resistant",
    sole: "PVC",
    insole: "Cushion insole",
    sizeRun: "11x3",
    sizeNote: "Kids UK 11 to 13, then 1 to 3",
    colors: 2,
    colorNames: ["Black", "White"],
    moq: "24 Pairs / 1 Carton",
    packing: "Single box, 24 pairs per carton",
    stock: "In Stock",
  },
  {
    code: "VF-509",
    name: "Ladies Buckle Sandal",
    category: "ladies-sandals",
    kind: "sandal",
    tint: "#be185d",
    upper: "Synthetic with metal buckle",
    sole: "TPR",
    insole: "Soft footbed",
    sizeRun: "4x8",
    sizeNote: "UK 4 to 8, 5 sizes",
    colors: 5,
    colorNames: ["Pink", "Beige", "Black", "Gold", "Wine"],
    moq: "36 Pairs / 1 Carton",
    packing: "Single box, 36 pairs per carton",
    stock: "Fast Dispatch",
  },
];
