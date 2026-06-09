export const USAGE_GUIDE = `# Seedance 2.0 MCP - Usage Guide

This community MCP adapter wraps the BytePlus ModelArk Seedance video generation API as
three local stdio tools. Calls require the ARK_API_KEY environment variable.

## Recommended webhook workflow

1. Deploy a publicly reachable HTTPS webhook receiver.
2. Call \`seedance_create_task\` with \`callback_url\`, your prompt, and any
   reference media URLs.
3. BytePlus POSTs task status changes to the callback URL. The request body
   matches the retrieve-task API response.
4. Use \`seedance_check_task\` only as a fallback if webhook delivery is delayed.
5. If the job succeeded, download the returned \`video_url\` promptly: generated
   URLs from ARK normally expire within 24 hours.

Webhook delivery does not make rendering faster. It removes repeated polling.
The local stdio MCP cannot receive public webhooks or proactively send a message
into a closed Codex/Claude turn; the callback must be handled by your own public
service.

## Models

- \`dreamina-seedance-2-0-260128\` (default): BytePlus Seedance 2.0 model.
- Set \`ARK_MODEL\` or pass \`model\` explicitly when your account uses another model ID.

## Parameters (\`seedance_create_task\`)

- \`prompt\` (string, required): natural-language description. Reference media as
  \`[Image1]\`, \`[Video1]\`, \`[Audio1]\` in 1-based order matching your arrays.
- \`model\` (string, optional, defaults to \`ARK_MODEL\` or \`dreamina-seedance-2-0-260128\`).
- \`duration\` (integer, optional, default \`5\`): seconds, range \`[4, 15]\`.
- \`ratio\` (enum, optional, default \`16:9\`): one of \`21:9\`, \`16:9\`, \`4:3\`,
  \`1:1\`, \`3:4\`, \`9:16\`, \`adaptive\`.
- \`resolution\` (enum, optional, default \`720p\`): \`480p\` or \`720p\`.
- \`generate_audio\` (boolean, optional, default \`true\`).
- \`watermark\` (boolean, optional, default \`true\`).
- \`web_search\` (boolean, optional, default \`false\`): prompt enhancement via web
  search. Only allowed when there is NO reference media.
- \`return_last_frame\` (boolean, optional, default \`false\`): also return the last
  frame as an image URL.
- \`callback_url\` (string, optional): public HTTPS endpoint that receives status
  change webhooks. BytePlus retries failed terminal-state callbacks up to 3 times.
- \`image_urls\` (array, optional, max 9): \`{ url, role? }\`. \`role\` defaults to
  \`reference_image\`. Use \`first_frame\` (and optionally \`last_frame\`) for
  image-to-video animation.
- \`video_urls\` (array, optional, max 3): \`{ url, role? }\`. \`role\` defaults to
  \`reference_video\`.
- \`audio_urls\` (array, optional, max 3): \`{ url, role? }\`. \`role\` defaults to
  \`reference_audio\`. Audio MUST be combined with at least one image or video
  reference; pure-text + audio is rejected by Seedance.

## Important notes

- Generated \`video_url\` (and \`last_frame_url\`) are signed URLs that expire,
  typically within 24 hours. Download them as soon as the task succeeds.
- All image / video / audio URLs you pass MUST be publicly reachable from the
  internet. Local file paths and intranet URLs do NOT work.
- A 15-second standard-model job usually needs 2-5 minutes to render. Webhooks
  reduce polling but do not reduce render time.
- \`web_search=true\` requires text-only input. If you also pass
  \`image_urls\`, \`video_urls\` or \`audio_urls\`, the create call will be rejected.
- The MCP never logs or returns your API key. Keep \`ARK_API_KEY\` in your
  client config / shell env, NOT in source control.
`;
