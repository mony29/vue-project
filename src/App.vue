<script setup lang="ts">
import { computed, ref } from "vue";

type Todo = {
  id: number;
  text: string;
  done: boolean;
};

const newTodo = ref("");
const todos = ref<Todo[]>([
  { id: 1, text: "Learn HTML", done: true },
  { id: 2, text: "Learn JavaScript", done: true },
  { id: 3, text: "Learn Vue", done: false },
  { id: 4, text: "hello", done: false },
]);

const removeTodo = (id: number) => {
  todos.value = todos.value.filter((todo) => todo.id !== id);
};

const addTodo = () => {
  if (!newTodo.value.trim()) return;

  todos.value.push({
    id: todos.value.length + 1,
    text: newTodo.value,
    done: false,
  });

  newTodo.value = "";
};

// Derived State (React: useMemo)
// In vue, no need (() => {}, [todos])
const remaining = computed(() => {
  return todos.value.filter((todo) => !todo.done).length;
});
</script>

<template>
  <div>
    <h1>My Vue Tasks</h1>
    <p>Items : {{ todos.length }}</p>
    <p>Items left: {{ remaining }}</p>

    <!-- In React: value={newTodo} onChange={(e) => setNewTodo(e.target.value)} -->
     <!-- Vue: v-model does both v-model="newTodo" -->
    <br />
    <form @submit.prevent="addTodo">
      <input v-model="newTodo" placeholder="Enter a todo" :required="true" />
      <button >Add</button>
    </form>
    <ul>
      <li v-for="todo in todos" :key="todo.id">
        <input type="checkbox" v-model="todo.done" />
        <span :class="{ 'is-done': todo.done }">{{
          todo.id + " : " + todo.text
        }}</span>
        <button @click="removeTodo(todo.id)">X</button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.is-done {
  text-decoration: line-through;
  color: gray;
}

input{
  border: #42b883 1px solid;
  padding: 6px;
  margin-bottom: 6px;
}

/* Add button */
button {
  padding: 4px 12px;
  margin-left: 6px;
  border-radius: 6px;
  border: 1px solid #42b883;
  background-color: #42b883;
  color: white;
  cursor: pointer;
  transition: 0.2s;
}

/* Delete button */
li button {
  background-color: #ff4d4f;
  border-color: #ff4d4f;
  margin-left: 10px;
  margin-top: 2px;
}
</style>
