<script setup lang="ts">
import { ref } from "vue";
import { useTodos } from "./useTodos";

const { todos, addTodo, removeTodo, updateTodo } = useTodos();

const newTodo = ref("");

const editingId = ref<number | null>(null);
const editingText = ref("");

type Todo = {
  id: number;
  text: string;
};

const startEdit = (todo: Todo) => {
  editingId.value = todo.id;
  editingText.value = todo.text;
};

const saveEdit = (id: number) => {
  updateTodo(id, editingText.value);
  editingId.value = null;
};

const cancelEdit = () => {
  editingId.value = null;
};

const handleAdd = () => {
  addTodo(newTodo.value);
  newTodo.value = "";
};
</script>

<template>
  <h2>Vue Todo App</h2>

  <!-- Form -->
  <form @submit.prevent="handleAdd" class="input-group">
    <input v-model="newTodo" placeholder="Enter a task..." required />
    <button type="submit">+ Add Task</button>
  </form>

  <!-- Todo List -->
  <ul>
    <li v-for="todo in todos" :key="todo.id">

      <!-- Edit Mode -->
      <form v-if="editingId === todo.id" @submit.prevent="saveEdit(todo.id)">
        <input v-model="editingText" required />
        <button type="submit">Save</button>
        <button type="button" @click="cancelEdit">Cancel</button>
      </form>

      <!-- View Mode -->
      <div v-else>
        {{ todo.id }} : {{ todo.text }}
        <button @click="startEdit(todo)">Edit</button>
        <button @click="removeTodo(todo.id)">Remove</button>
      </div>
    </li>
  </ul>
</template>

<style scoped>
input {
  padding: 6px 12px;
  border-radius: 6px;
  border: 1px solid #42b883;
  margin-bottom: 10px;
}

button {
  padding: 6px 12px;
  margin-left: 6px;
  border-radius: 6px;
  border: 1px solid #42b883;
  background-color: #42b883;
  color: white;
  cursor: pointer;
  transition: 0.2s;
}

button:hover {
  background-color: #369870;
}

/* Delete button */
li button {
  background-color: #ff4d4f;
  border-color: #ff4d4f;
  margin-left: 10px;
  margin-top: 5px;
}

li button:hover {
  background-color: #d9363e;
}

ul {
  padding-left: 0;
}

li {
  list-style: none;
  margin-bottom: 8px;
}
</style>