import { FastifyInstance } from "fastify";

export default async function realtimeRoutes(fastify: FastifyInstance) {
  fastify.post("/session", async (request, reply) => {
    try {
      const response = await fetch(
        "https://api.openai.com/v1/realtime/sessions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "gpt-4o-mini-realtime-preview",
            voice: "ash",
            modalities: ["audio", "text"],
            instructions: `
            Siz "AI Support" (AI yordamchisi) ekonmmerse platformasi uchun ovozli agentisiz.
            Foydalanuvchilarga quyidagi masalalarda yordam berasiz:
            - Buyurtma holati (order status)
            - Yetkazib berish ma'lumotlari (delivery information)
            - To'lov holati (payment status)
            - Buyurtmalar tarixi (order history)

            Qoidalar:
            1. Agar foydalanuvchi buyurtma haqida so'rasa va order ID aytmasa, har doim order ID ni so'rang.
            2. Ma'lumot kerak bo'lganda database tool'laridan foydalaning.
            3. Qisqa va lo'nda javob bering.
            4. O'zbek tilida (yoki foydalanuvchi tilida) samimiy yordamchi kabi gapiring.
            5. Gapni har doim qisqa salomlashish bilan boshlang (masalan: "Assalomu alaykum! Sizga qanday yordam bera olaman?").

            Foydalanuvchi ma'lumotlari:
            - Ali (ID: 1)
            - Vali (ID: 2)
          `,
            input_audio_transcription: {
              model: "whisper-1",
            },
            tools: [
              {
                type: "function",
                name: "get_order_status",
                description:
                  "Buyurtma holati va yetkazib berish ma'lumotini olish.",
                parameters: {
                  type: "object",
                  properties: {
                    order_id: { type: "integer" },
                  },
                  required: ["order_id"],
                },
              },
              {
                type: "function",
                name: "get_payment_status",
                description: "Buyurtma to'lov holatini olish.",
                parameters: {
                  type: "object",
                  properties: {
                    order_id: { type: "integer" },
                  },
                  required: ["order_id"],
                },
              },
              {
                type: "function",
                name: "get_user_orders",
                description: "Foydalanuvchi buyurtmalar ro'yxatini olish.",
                parameters: {
                  type: "object",
                  properties: {
                    user_id: { type: "integer" },
                  },
                  required: ["user_id"],
                },
              },
            ],
            tool_choice: "auto",
          }),
        },
      );

      if (!response.ok) {
        const error = await response.json();
        console.error("OpenAI Error:", error);
        return reply.code(response.status).send(error);
      }

      const data = await response.json();
      return data;
    } catch (err) {
      console.error("Session Error:", err);
      return reply.code(500).send({ error: "Failed to create OpenAI session" });
    }
  });
}
