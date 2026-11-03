const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export interface Variant {
  weight: string;
  price: number;
}

export interface Product {
  _id: string;
  slug: string;
  name: string;
  hindiName: string;
  description: string;
  weight: string;
  price: number;
  category: string;
  color: string;
  bgColor: string;
  featured?: boolean;
  variants?: Variant[];
  benefits: string[];
  image?: string;
  inStock?: boolean;
}

export interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface Subscriber {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface Order {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  address: string;
  notes?: string;
  items: { name: string; price: number; quantity: number }[];
  subtotal: number;
  discount: number;
  total: number;
  status: string;
  createdAt: string;
}

function authHeaders(): Record<string, string> {
  const token = localStorage.getItem("admin_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
      ...(options.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}

const PRODUCTS_CACHE_KEY = "products_cache_v1";
let productsPromise: Promise<Product[]> | null = null;

export function readCachedProducts(): Product[] {
  try { return JSON.parse(localStorage.getItem(PRODUCTS_CACHE_KEY) || "[]"); } catch { return []; }
}

function loadProductsCached(): Promise<Product[]> {
  if (!productsPromise) {
    productsPromise = request<{ success: boolean; products: Product[] }>("/products")
      .then(r => {
        try { localStorage.setItem(PRODUCTS_CACHE_KEY, JSON.stringify(r.products)); } catch { /* storage full/blocked */ }
        return r.products;
      })
      .catch(err => { productsPromise = null; throw err; });
  }
  return productsPromise;
}

async function uploadImage(file: File): Promise<{ success: boolean; url: string }> {
  const formData = new FormData();
  formData.append("image", file);
  const res = await fetch(`${API_URL}/upload`, {
    method: "POST",
    headers: { ...authHeaders() },
    body: formData,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Upload failed");
  return data;
}

export const api = {
  getProducts: () => request<{ success: boolean; products: Product[] }>("/products"),
  // Cached version for storefront pages: returns last-seen products instantly, refreshes in background
  getProductsCached: loadProductsCached,
  getProduct: (slug: string) => request<{ success: boolean; product: Product }>(`/products/${slug}`),
  createProduct: (body: Partial<Product>) =>
    request<{ success: boolean; product: Product }>("/products", { method: "POST", body: JSON.stringify(body) }),
  updateProduct: (id: string, body: Partial<Product>) =>
    request<{ success: boolean; product: Product }>(`/products/${id}`, { method: "PUT", body: JSON.stringify(body) }),
  deleteProduct: (id: string) =>
    request<{ success: boolean }>(`/products/${id}`, { method: "DELETE" }),
  uploadImage,

  placeOrder: (body: Record<string, unknown>) =>
    request<{ success: boolean; order: Order }>("/orders", { method: "POST", body: JSON.stringify(body) }),
  getOrders: () => request<{ success: boolean; orders: Order[] }>("/orders"),
  updateOrderStatus: (id: string, status: string) =>
    request<{ success: boolean; order: Order }>(`/orders/${id}/status`, { method: "PUT", body: JSON.stringify({ status }) }),

  sendContact: (body: Record<string, unknown>) =>
    request<{ success: boolean }>("/contact", { method: "POST", body: JSON.stringify(body) }),
  getMessages: () => request<{ success: boolean; messages: ContactMessage[] }>("/contact"),

  signupDiscount: (body: Record<string, unknown>) =>
    request<{ success: boolean }>("/discount-signup", { method: "POST", body: JSON.stringify(body) }),
  getSubscribers: () => request<{ success: boolean; subscribers: Subscriber[] }>("/discount-signup"),

  login: (username: string, password: string) =>
    request<{ success: boolean; token: string; username: string }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),
};

export const categories = ["All", "Whole Spices", "Ground Spices", "Blends"];
