<template>
  <li class="list">
    <div class="task-left">
      <input
        type="checkbox"
        :checked="todo.is_done"
        @change="handleToggle"
      />
      <span class="task" :class="{ completed: todo.is_done }">{{ todo.title }}</span>
    </div>
    <button class="delete-btn" @click.stop="deleteTodo(todo.id)" aria-label="Delete task">
      <i class="uil uil-trash-alt"></i>
    </button>
  </li>
</template>
<script>
import { useTodoStore } from "../stores/todo";
export default {
  setup() {
    const todoStore = useTodoStore();
    return { todoStore };
  },
  props: ["todo", "icon"],
  methods: {
    async handleToggle() {
      console.log('handleToggle clicked for', this.todo.id);
      try {
        await this.todoStore.toggleStatus(this.todo.id);
      } catch (err) {
        console.error('toggleStatus error', err);
      }
    },
    async deleteTodo(todoId) {
      await this.todoStore.deleteTodo(todoId);
    },
  },
};
</script>

<style scoped>
.list {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.task-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  flex: 1;
}

.task {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.completed {
  text-decoration: line-through;
  color: #999;
}

.delete-btn {
  border: none;
  background: transparent;
  cursor: pointer;
  color: #ff4d4f;
  font-size: 18px;
  padding: 4px;
  border-radius: 6px;
  flex: 0 0 auto;
}

.delete-btn:hover {
  background: rgba(255, 77, 79, 0.12);
}
</style>