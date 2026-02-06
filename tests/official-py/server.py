from mcp.server.fastmcp import FastMCP

mcp = FastMCP("todo")

todos: list[dict] = []
next_id = 1


@mcp.tool()
def add_todo(title: str) -> dict:
    """Add a new todo item."""
    global next_id
    todo = {"id": str(next_id), "title": title, "completed": False}
    next_id += 1
    todos.append(todo)
    return todo


@mcp.tool()
def list_todos() -> list[dict]:
    """List all todo items."""
    return todos


@mcp.tool()
def complete_todo(id: str) -> dict:
    """Mark a todo item as completed."""
    for todo in todos:
        if todo["id"] == id:
            todo["completed"] = True
            return todo
    return {"error": f"Todo {id} not found"}


@mcp.tool()
def delete_todo(id: str) -> str:
    """Delete a todo item."""
    for i, todo in enumerate(todos):
        if todo["id"] == id:
            todos.pop(i)
            return f"Deleted todo {id}"
    return f"Todo {id} not found"


if __name__ == "__main__":
    mcp.run(transport="stdio")
