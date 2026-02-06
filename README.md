# MCPCat Skills

AI coding agent skills for integrating [MCPCat](https://mcpcat.io) analytics into your MCP servers.

## Available Skills

| Skill | Description |
|-------|-------------|
| `install-mcpcat-typescript` | Install and configure MCPCat in a TypeScript MCP server |
| `install-mcpcat-python` | Install and configure MCPCat in a Python MCP server |

## Installation

Install all skills:

```bash
npx skills add mcpcat/skills
```

Install a specific skill:

```bash
npx skills add mcpcat/skills --skill install-mcpcat-typescript
npx skills add mcpcat/skills --skill install-mcpcat-python
```

## What is MCPCat?

MCPCat is a one-line analytics SDK for MCP (Model Context Protocol) servers. It automatically captures tool usage patterns, user intent, and session data at the protocol level — no manual instrumentation required.

- [MCPCat Website](https://mcpcat.io)
- [TypeScript SDK](https://github.com/MCPCat/mcpcat-typescript-sdk)
- [Python SDK](https://github.com/MCPCat/mcpcat-python-sdk)

## License

MIT
