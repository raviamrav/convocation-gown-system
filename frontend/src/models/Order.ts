export type OrderStatus = "Enquiry" | "Pending" | "Confirmed" | "Delivered" | "Complete";

export interface OrderItem {
  gownName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Order {
  id: number;
  customerName: string;
  orderDate?: string;
  deliveryDate: string;
  totalAmount: number;
  orderStatus: OrderStatus | string;
  items: OrderItem[];
}
