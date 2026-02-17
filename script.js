// Firebase SDK imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// 🔴 PASTE YOUR FIREBASE CONFIG HERE
const firebaseConfig = {
  apiKey: "AIzaSyA7OT-JlUuxJJNsRPeuCtcwBCBUxZ4evYs",
  authDomain: "taskflow-todo-app-67961.firebaseapp.com",
  projectId: "taskflow-todo-app-67961",
  storageBucket: "taskflow-todo-app-67961.firebasestorage.app",
  messagingSenderId: "44611168043",
  appId: "1:44611168043:web:3bdd497994c2404147476e"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const todosRef = collection(db, "todos");

// UI Elements
const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");
const clearDoneBtn = document.getElementById("clearDone");
const clearAllBtn = document.getElementById("clearAll");

// Load Todos
async function loadTodos() {
  list.innerHTML = "";
  const snapshot = await getDocs(todosRef);
  snapshot.forEach(docSnap => {
    const todo = { id: docSnap.id, ...docSnap.data() };
    renderTodo(todo);
  });
}

// Render Todo
function renderTodo(todo) {
  const li = document.createElement("li");
  li.className = `item ${todo.done ? "done" : ""}`;

  const cb = document.createElement("input");
  cb.type = "checkbox";
  cb.checked = todo.done;
  cb.onchange = async () => {
    await updateDoc(doc(db, "todos", todo.id), {
      done: !todo.done
    });
    loadTodos();
  };

  const span = document.createElement("span");
  span.className = "text";
  span.textContent = todo.text;

  const spacer = document.createElement("div");
  spacer.className = "spacer";

  const del = document.createElement("button");
  del.className = "del";
  del.textContent = "Delete";
  del.onclick = async () => {
    await deleteDoc(doc(db, "todos", todo.id));
    loadTodos();
  };

  li.append(cb, span, spacer, del);
  list.appendChild(li);
}

// Add Todo
form.addEventListener("submit", async e => {
  e.preventDefault();
  if (!input.value.trim()) return;

  await addDoc(todosRef, {
    text: input.value.trim(),
    done: false,
    createdAt: Date.now()
  });

  input.value = "";
  loadTodos();
});

// Clear All
clearAllBtn.onclick = async () => {
  const snapshot = await getDocs(todosRef);
  snapshot.forEach(d => deleteDoc(doc(db, "todos", d.id)));
  loadTodos();
};

loadTodos();
