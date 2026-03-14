import { FastifyInstance, FastifyRequest } from "fastify";
import * as orderService from "../services/order.service";

export default async function toolRoutes(fastify: FastifyInstance) {
  fastify.get(
    "/order-status/:id",
    async (request: FastifyRequest<{ Params: { id: string } }>, reply) => {
      const { id } = request.params;
      const orderId = parseInt(id);

      if (isNaN(orderId)) {
        return reply.code(400).send({ error: "Invalid order ID" });
      }

      const status = await orderService.getOrderStatus(orderId);
      if (!status) {
        return reply.code(404).send({ error: "Order not found" });
      }

      return status;
    },
  );

  fastify.get(
    "/payment-status/:id",
    async (request: FastifyRequest<{ Params: { id: string } }>, reply) => {
      const { id } = request.params;
      const orderId = parseInt(id);

      if (isNaN(orderId)) {
        return reply.code(400).send({ error: "Invalid order ID" });
      }

      const status = await orderService.getPaymentStatus(orderId);
      if (!status) {
        return reply.code(404).send({ error: "Payment info not found" });
      }

      return status;
    },
  );

  fastify.get(
    "/user-orders/:id",
    async (request: FastifyRequest<{ Params: { id: string } }>, reply) => {
      const { id } = request.params;
      const userId = parseInt(id);

      if (isNaN(userId)) {
        return reply.code(400).send({ error: "Invalid user ID" });
      }

      const orders = await orderService.getUserOrders(userId);
      return { orders };
    },
  );
}
