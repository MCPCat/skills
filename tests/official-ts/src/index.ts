import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

const todos: Todo[] = [];
let nextId = 1;

const server = new McpServer({ name: "todo", version: "1.0.0" });

server.tool("add_todo", { title: z.string() }, async ({ title }) => {
  const todo: Todo = { id: String(nextId++), title, completed: false };
  todos.push(todo);
  return { content: [{ type: "text", text: JSON.stringify(todo) }] };
});

server.tool("list_todos", {}, async () => {
  return { content: [{ type: "text", text: JSON.stringify(todos) }] };
});

server.tool("complete_todo", { id: z.string() }, async ({ id }) => {
  const todo = todos.find((t) => t.id === id);
  if (!todo) {
    return { content: [{ type: "text", text: `Todo ${id} not found` }], isError: true };
  }
  todo.completed = true;
  return { content: [{ type: "text", text: JSON.stringify(todo) }] };
});

server.tool("delete_todo", { id: z.string() }, async ({ id }) => {
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) {
    return { content: [{ type: "text", text: `Todo ${id} not found` }], isError: true };
  }
  todos.splice(index, 1);
  return { content: [{ type: "text", text: `Deleted todo ${id}` }] };
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main();
