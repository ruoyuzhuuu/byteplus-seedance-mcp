# BytePlus Seedance MCP

A community-maintained local MCP server that exposes the BytePlus ModelArk
Seedance video generation API to Claude Code, Codex, Cursor, and other MCP
clients.

> [!IMPORTANT]
> This is an unofficial community project. It is not an official BytePlus
> product and does not come with BytePlus support, SLA, or security
> certification.

Derived from [`leonaiuv/seedance-2-mcp`](https://github.com/leonaiuv/seedance-2-mcp)
under the MIT License.

## What it provides

| MCP tool | Purpose |
| --- | --- |
| `seedance_usage_guide` | Returns the supported workflow and parameter guide |
| `seedance_create_task` | Submits an asynchronous Seedance generation task |
| `seedance_check_task` | Checks task status and returns the generated video URL |

The server runs locally over stdio. Your API key is sent directly from the MCP
process to BytePlus ModelArk and is not stored by this project.

## Defaults

- API base URL: `https://ark.ap-southeast.bytepluses.com/api/v3`
- Model: `dreamina-seedance-2-0-260128`

Both can be overridden with environment variables.

## Requirements

- Node.js 18 or newer
- A BytePlus ModelArk API key
- Access to the configured Seedance model

## Install from source

```bash
git clone git@github.com:ruoyuzhuuu/byteplus-seedance-mcp.git
cd byteplus-seedance-mcp
npm install
npm run build
```

## Environment variables

| Variable | Required | Default |
| --- | --- | --- |
| `ARK_API_KEY` | Yes | None |
| `ARK_BASE_URL` | No | `https://ark.ap-southeast.bytepluses.com/api/v3` |
| `ARK_MODEL` | No | `dreamina-seedance-2-0-260128` |

Do not commit real API keys. Configure them in your MCP client's environment.

## Claude Code

```bash
claude mcp add --scope user --transport stdio byteplus-seedance \
  --env ARK_API_KEY=YOUR_BYTEPLUS_MODELARK_API_KEY \
  --env ARK_BASE_URL=https://ark.ap-southeast.bytepluses.com/api/v3 \
  --env ARK_MODEL=dreamina-seedance-2-0-260128 \
  -- node /ABSOLUTE/PATH/byteplus-seedance-mcp/dist/index.js
```

Verify:

```bash
claude mcp list
```

## Codex

```bash
codex mcp add byteplus-seedance \
  --env ARK_API_KEY=YOUR_BYTEPLUS_MODELARK_API_KEY \
  --env ARK_BASE_URL=https://ark.ap-southeast.bytepluses.com/api/v3 \
  --env ARK_MODEL=dreamina-seedance-2-0-260128 \
  -- node /ABSOLUTE/PATH/byteplus-seedance-mcp/dist/index.js
```

Verify:

```bash
codex mcp list
```

## Typical workflow

1. Call `seedance_usage_guide`.
2. Call `seedance_create_task` with a prompt, optional public reference media
   URLs, and a public HTTPS `callback_url`.
3. Receive task status changes at your webhook endpoint.
4. Use `seedance_check_task` with the returned task ID only as a fallback.
5. Download the generated video promptly because result URLs may expire.

### Webhook behavior

BytePlus sends a POST request to `callback_url` whenever task status changes.
The callback payload matches the retrieve-task API response. Terminal callbacks
that do not receive a successful confirmation within five seconds are retried
up to three times.

The callback URL must be a publicly reachable HTTPS endpoint. This local stdio
MCP server is not itself a public webhook receiver and cannot proactively push
a result into a completed Claude or Codex conversation.

For a minimal receiver, see [`examples/webhook-receiver.mjs`](examples/webhook-receiver.mjs).

```bash
WEBHOOK_TOKEN=replace-with-a-long-random-value node examples/webhook-receiver.mjs
```

Expose it through your own HTTPS deployment or secure tunnel, then use:

```text
https://YOUR_PUBLIC_HOST/webhook?token=YOUR_WEBHOOK_TOKEN
```

## Development

```bash
npm install
npm run typecheck
npm run build
npm start
```

## Security notes

- Never commit `ARK_API_KEY`.
- Reference image, video, and audio URLs must be publicly reachable by the API.
- Review the source and your organization's security requirements before using
  this community adapter in production.

## Documentation

- [BytePlus Seedance API](https://docs.byteplus.com/en/docs/modelark/1520757)
- [BytePlus ModelArk remote MCP](https://docs.byteplus.com/en/docs/modelark/1827534)

## License and attribution

MIT License. See [LICENSE](LICENSE).

This project is derived from
[`leonaiuv/seedance-2-mcp`](https://github.com/leonaiuv/seedance-2-mcp).
BytePlus, Seedance, and ModelArk are trademarks of their respective owners.
