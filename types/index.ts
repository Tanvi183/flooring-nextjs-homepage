export interface Material {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  description: string;
  tag: string;
  image: string;
  texture: string;
}

export interface Product {
  name: string;
  material: string;
  tone: string;
  room: string;
  price: string;
  image: string;
  label: string;
}

export interface RealHomeProduct {
  name: string;
  category: string;
  image: string;
  link: string;
}

export interface RealHome {
  id: string;
  name: string;
  handle: string;
  rating: string;
  room: string;
  review: string;
  image: string;
  product: RealHomeProduct;
}

