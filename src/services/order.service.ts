import prisma from "../db/prisma";

export interface OrderStatus {
  status: string;
  delivery_status: string;
  total_price: number;
}

export interface PaymentStatus {
  status: string;
  method: string;
  amount: number;
}

export const getOrderStatus = async (
  order_id: number,
): Promise<OrderStatus | null> => {
  const order = await prisma.order.findUnique({
    where: { id: order_id },
  });

  if (!order) return null;

  return {
    status: order.status,
    delivery_status: order.delivery_status,
    total_price: order.total_price,
  };
};

export const getPaymentStatus = async (
  order_id: number,
): Promise<PaymentStatus | null> => {
  const payment = await prisma.payment.findFirst({
    where: { order_id },
  });

  if (!payment) return null;

  return {
    status: payment.status,
    method: payment.method,
    amount: payment.amount,
  };
};

export const getUserOrders = async (user_id: number) => {
  const orders = await prisma.order.findMany({
    where: { user_id },
    orderBy: { created_at: "desc" },
  });

  return orders;
};
