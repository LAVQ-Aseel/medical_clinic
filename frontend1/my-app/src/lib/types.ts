export type User = {
  id: number;
  fullname: string;
  email: string;
  phoneNumber: string;
  age: number;
  gender: string;
  roleId: number;
  roleName: string;
  permissions: string[];
};

export type Service = {
  services_id: number;
  services_name: string;
  description?: string;
  price: number;
  image_url: string;
  video_url?: string | null;
};

export type Product = {
  product_id: number;
  product_name: string;
  description?: string;
  price: number;
  image_url: string;
};

export type CartItem = Product & { quantity: number };

export type Booking = {
  book_id: number;
  user_id: number;
  user_name: string;
  service_id: number;
  service_name: string;
  time: string;
  status?: string;
};

export type VideoClip = {
  id: string | number;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
  featured?: boolean;
};

