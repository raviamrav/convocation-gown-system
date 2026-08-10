import api from "./api";
import type { Order } from "../models/Order";

export async function submitOrder(orderData: {
  customerName: string;
  email: string;
  phone: string;
  deliveryDate: string;
  items: { gownId: number; quantity: number }[];
}) {
  const response = await api.post("/order", orderData);
  return response.data;
}

export async function getOrders(): Promise<Order[]> {
  const response = await api.get<Order[]>("/order");
  return response.data;
}

export async function updateOrderStatus(orderId: number, orderStatus: string) {
  const response = await api.put(`/order/${orderId}/status`, { orderStatus });
  return response.data;
}