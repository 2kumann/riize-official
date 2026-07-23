const uchiwaDescription =
  "応援うちわを収納できる専用ホルダーと、長さ調節可能なストラップがセットになったアイテムです。ライブやイベントだけでなく、普段のお出かけにもご使用いただけます。";

const fanlightDescription =
  "RIIZE OFFICIAL FANLIGHTを収納できるショルダーバッグです。ライブ会場への持ち運びはもちろん、普段使いにもおすすめです。";

type Product = {
  id: number;
  name: string;
  image: string;
  price: number;
  category?: string;
  soldOut?: boolean;
  description?: string;
  size?: string;
  material?: string;
};

export const products: Product[] = [
  {
    id: 1,
    category: "RIIZE OFFICIAL MD",
    name: "うちわホルダー&ストラップセット SHOTARO",
    image: "/images/p2.jpg",
    price: 900,
    soldOut: true,
    description: uchiwaDescription,
    size: "うちわホルダー：約330×330mm\nストラップ：約700〜1200mm",
    material: "PVC・ポリエステル・合金",
  },
  {
    id: 2,
    category: "RIIZE OFFICIAL MD",
    name: "うちわホルダー&ストラップセット EUNSEOK",
    image: "/images/p2.jpg",
    price: 900,
    soldOut: true,
    description: uchiwaDescription,
    size: "うちわホルダー：約330×330mm\nストラップ：約700〜1200mm",
    material: "PVC・ポリエステル・合金",
  },
  {
    id: 3,
    category: "RIIZE OFFICIAL MD",
    name: "うちわホルダー&ストラップセット SUNGCHAN",
    image: "/images/p2.jpg",
    price: 900,
    soldOut: true,
    description: uchiwaDescription,
    size: "うちわホルダー：約330×330mm\nストラップ：約700〜1200mm",
    material: "PVC・ポリエステル・合金",
  },
  {
    id: 4,
    category: "RIIZE OFFICIAL MD",
    name: "うちわホルダー&ストラップセット WONBIN",
    image: "/images/p2.jpg",
    price: 900,
    soldOut: true,
    description: uchiwaDescription,
    size: "うちわホルダー：約330×330mm\nストラップ：約700〜1200mm",
    material: "PVC・ポリエステル・合金",
  },
  {
    id: 5,
    category: "RIIZE OFFICIAL MD",
    name: "うちわホルダー&ストラップセット SOHEE",
    image: "/images/p2.jpg",
    price: 900,
    soldOut: true,
    description: uchiwaDescription,
    size: "うちわホルダー：約330×330mm\nストラップ：約700〜1200mm",
    material: "PVC・ポリエステル・合金",
  },
  {
    id: 6,
    category: "RIIZE OFFICIAL MD",
    name: "うちわホルダー&ストラップセット ANTON",
    image: "/images/p2.jpg",
    price: 900,
    soldOut: true,
    description: uchiwaDescription,
    size: "うちわホルダー：約330×330mm\nストラップ：約700〜1200mm",
    material: "PVC・ポリエステル・合金",
  },

  {
    id: 7,
    category: "RIIZE OFFICIAL MD",
    name: "FANLIGHTバッグ SHOTARO",
    image: "/images/p1.jpg",
    price: 900,
    soldOut: true,
    description: fanlightDescription,
    size: "約250×170×80mm",
    material: "ポリエステル・PVC・合金",
  },
  {
    id: 8,
    category: "RIIZE OFFICIAL MD",
    name: "FANLIGHTバッグ EUNSEOK",
    image: "/images/p1.jpg",
    price: 900,
    soldOut: true,
    description: fanlightDescription,
    size: "約250×170×80mm",
    material: "ポリエステル・PVC・合金",
  },
  {
    id: 9,
    category: "RIIZE OFFICIAL MD",
    name: "FANLIGHTバッグ SUNGCHAN",
    image: "/images/p1.jpg",
    price: 900,
    soldOut: true,
    description: fanlightDescription,
    size: "約250×170×80mm",
    material: "ポリエステル・PVC・合金",
  },
  {
    id: 10,
    category: "RIIZE OFFICIAL MD",
    name: "FANLIGHTバッグ WONBIN",
    image: "/images/p1.jpg",
    price: 900,
    soldOut: true,
    description: fanlightDescription,
    size: "約250×170×80mm",
    material: "ポリエステル・PVC・合金",
  },
  {
    id: 11,
    category: "RIIZE OFFICIAL MD",
    name: "FANLIGHTバッグ SOHEE",
    image: "/images/p1.jpg",
    price: 900,
    soldOut: true,
    description: fanlightDescription,
    size: "約250×170×80mm",
    material: "ポリエステル・PVC・合金",
  },
  {
    id: 12,
    category: "RIIZE OFFICIAL MD",
    name: "FANLIGHTバッグ ANTON",
    image: "/images/p1.jpg",
    price: 900,
    soldOut: true,
    description: fanlightDescription,
    size: "約250×170×80mm",
    material: "ポリエステル・PVC・合金",
  },
  {
  id: 13,
  name: "BIG UCHIWA",
  image: "/images/p3.jpg",
  price: 900,
},

{
  id: 14,
  name: "ランダムフォトカード（全24種）",
  image: "/images/p4.jpg",
  price: 300,
},

{
  id: 15,
  name: "ランダムトイ（全34種）",
  image: "/images/p5.jpg",
  price: 500,
},

{
  id: 16,
  name: "ランダム白筆アクリルキーホルダー（全6種）",
  image: "/images/p6.jpg",
  price: 880,
},

{
  id: 17,
  name: "RIIZE FANLIGHT RING [WHITE ver.]",
  image: "/images/p7.jpg",
  price: 1500,
},

{
  id: 18,
  name: "GROUP PHOTO SET_RIIZE",
  image: "/images/p8.jpg",
  price: 1850,
}
];

