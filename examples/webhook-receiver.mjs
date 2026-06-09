#!/usr/bin/env node
import { createServer } from "node:http";

const port = Number(process.env.PORT || 8787);
const expectedToken = process.env.WEBHOOK_TOKEN;

if (!expectedToken) {
  console.error("Missing WEBHOOK_TOKEN environment variable.");
  process.exit(1);
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

  if (
    req.method !== "POST" ||
    url.pathname !== "/webhook" ||
    url.searchParams.get("token") !== expectedToken
  ) {
    res.writeHead(404).end();
    return;
  }

  try {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const event = JSON.parse(Buffer.concat(chunks).toString("utf8"));

    console.log(
      JSON.stringify({
        received_at: new Date().toISOString(),
        task_id: event.id,
        status: event.status,
        video_url: event.content?.video_url,
        last_frame_url: event.content?.last_frame_url,
        error: event.error,
      }),
    );

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ received: true }));
  } catch (error) {
    console.error("Invalid webhook payload:", error);
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ received: false }));
  }
});

server.listen(port, "0.0.0.0", () => {
  console.error(`Webhook receiver listening on port ${port}`);
});
