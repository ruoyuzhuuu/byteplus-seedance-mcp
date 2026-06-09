# BytePlus Seedance MCP adapter

This is a community adapter derived from `leonaiuv/seedance-2-mcp` under the
MIT license. It is not an official BytePlus product or supported service.

Defaults:

- Base URL: `https://ark.ap-southeast.bytepluses.com/api/v3`
- Model: `dreamina-seedance-2-0-260128`

Required environment variable:

```bash
ARK_API_KEY=<your BytePlus ModelArk API key>
```

Optional overrides:

```bash
ARK_BASE_URL=https://ark.ap-southeast.bytepluses.com/api/v3
ARK_MODEL=dreamina-seedance-2-0-260128
```

The adapter exposes three local MCP tools: usage guide, create task, and check
task. It translates MCP calls into the BytePlus asynchronous Seedance REST API.
