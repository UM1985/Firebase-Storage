import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { firestoreDB } from "../firebase.js";
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";

const tasksCollection = collection(firestoreDB, "tasks");

// ✅ Fetch Tasks
export const fetchTasks = createAsyncThunk("tasks/fetch", async () => {
  const data = await getDocs(tasksCollection);
  return data.docs.map((d) => ({ id: d.id, ...d.data() }));
});

// ✅ Add Task
export const addTask = createAsyncThunk("tasks/add", async (task) => {
  const docRef = await addDoc(tasksCollection, task);
  return { id: docRef.id, ...task };
});

// ✅ Update Task (FIXED)
export const updateTask = createAsyncThunk(
  "tasks/update",
  async ({ id, data }) => {
    const ref = doc(firestoreDB, "tasks", id); // ✅ fixed DB reference
    await updateDoc(ref, data);
    return { id, ...data }; // ✅ return spread data, not nested data
  }
);

// ✅ Delete Task (FIXED)
export const deleteTask = createAsyncThunk("tasks/delete", async (id) => {
  const ref = doc(firestoreDB, "tasks", id); // ✅ fixed DB reference
  await deleteDoc(ref);
  return id;
});

const firestoreSlice = createSlice({
  name: "tasks",
  initialState: {
    tasks: [],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.tasks = action.payload;
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.tasks.push(action.payload);
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const { id, ...updatedData } = action.payload;
        state.tasks = state.tasks.map((t) =>
          t.id === id ? { ...t, ...updatedData } : t
        );
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter((t) => t.id !== action.payload);
      });
  },
});

export default firestoreSlice.reducer;
