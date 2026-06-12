import { defineStore } from "pinia";

type Todo = {
  id: string;
  title: string;
  is_done: boolean;
  created_at?: string;
};

const HASURA_URL = import.meta.env.VITE_HASURA_HTTP;
const HASURA_ADMIN_SECRET = import.meta.env.VITE_HASURA_ADMIN_SECRET;

const FETCH_TODOS = `
  query FetchTodos {
    todos(order_by: { created_at: desc }) {
      id
      title
      is_done
      created_at
    }
  }
`;

const ADD_TODO = `
  mutation AddTodo($title: String!) {
    insert_todos_one(object: { title: $title, is_done: false }) {
      id
      title
      is_done
      created_at
    }
  }
`;

const TOGGLE_TODO = `
  mutation ToggleTodo($id: uuid!, $is_done: Boolean!) {
    update_todos_by_pk(pk_columns: { id: $id }, _set: { is_done: $is_done }) {
      id
      title
      is_done
      created_at
    }
  }
`;

const DELETE_TODO = `
  mutation DeleteTodo($id: uuid!) {
    delete_todos_by_pk(id: $id) {
      id
    }
  }
`;

const CLEAR_ALL_TODOS = `
  mutation ClearAllTodos {
    delete_todos(where: {}) {
      affected_rows
    }
  }
`;

async function graphqlRequest(query: string, variables: Record<string, unknown> = {}) {
  const response = await fetch(HASURA_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-hasura-admin-secret": HASURA_ADMIN_SECRET,
    },
    body: JSON.stringify({ query, variables }),
  });

  const result = await response.json();

  // Debug logging for GraphQL issues
  if (result.errors) {
    console.error("GraphQL errors for query:", query, "variables:", variables, result.errors);
  }

  if (!response.ok) {
    console.error("Network error for GraphQL request", response.status, response.statusText);
    throw new Error("Network error");
  }

  if (result.errors) {
    throw new Error(result.errors?.[0]?.message || "GraphQL request failed");
  }

  return result.data;
}

export const useTodoStore = defineStore("todo", {
  state: () => ({
    todos: [] as Todo[],
  }),
  getters: {
    countTodos: (state) => state.todos.filter((todo) => !todo.is_done).length,
  },
  actions: {
    async fetchTodos() {
      const data = await graphqlRequest(FETCH_TODOS);
      this.todos = data.todos ?? [];
    },
    async addTodo(todo: string) {
      const title = todo.trim();
      if (!title) return;

      await graphqlRequest(ADD_TODO, { title });
      await this.fetchTodos();
    },
    async toggleStatus(id: string) {
      const foundTodo = this.todos.find((t) => t.id === id);
      if (!foundTodo) return;

      const nextValue = !foundTodo.is_done;
      this.todos = this.todos.map((todo) =>
        todo.id === id ? { ...todo, is_done: nextValue } : todo,
      );

      await graphqlRequest(TOGGLE_TODO, {
        id,
        is_done: nextValue,
      }).catch((error) => {
        this.todos = this.todos.map((todo) =>
          todo.id === id ? { ...todo, is_done: !nextValue } : todo,
        );
        throw error;
      });
    },
    async deleteTodo(id: string) {
      await graphqlRequest(DELETE_TODO, { id });
      this.todos = this.todos.filter((todo) => todo.id !== id);
    },
    async clearAll() {
      await graphqlRequest(CLEAR_ALL_TODOS);
      this.todos = [];
    },
  },
});