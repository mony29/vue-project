import { onMounted, ref, watch } from "vue";

type Todo = {
  id: number;
  text: string;
  done: boolean;
}

export function useTodos() {
  const todos = ref<Todo[]>([]);

  // 1. Load from LocalStorag (onMounted = useEffect with empty array)
  onMounted(() => {
    const saved = localStorage.getItem('vue-todos');
    if (saved) todos.value = JSON.parse(saved);
  })

  // 2. The "Side Effect" (watch = useEffect with dependency)
  // deep: true is needed for arrays/objects in Vue
  watch(todos, (newVal) => {
    localStorage.setItem('vue-todos', JSON.stringify(newVal));
  }, { deep: true })

  const addTodo = (text: string) => {
    todos.value.push({
      // id: Date.now(), 
      id: todos.value.length + 1,
      text,
      done: false,
    })
  }

  const removeTodo = (id: number) => {
    todos.value = todos.value.filter(todo => todo.id !== id);
  }

  const updateTodo = (id: number, newText: string) => {
    const todo = todos.value.find(todo => todo.id === id);
    if (todo) todo.text = newText;
    return newText;
  }

  return {
    todos,
    addTodo,
    removeTodo,
    updateTodo
  }
}