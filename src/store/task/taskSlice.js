import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { createTaskAPI, deleteTaskAPI, fetchTasksAPI, updateTaskAPI } from "../../services/task/taskAPI";
import { ROUTES } from "../../constants/routes";

const initialState = {
  items: [],
  loading: false,
  error: null
};

export const fetchTasks = createAsyncThunk(
  ROUTES.apiURL.getTasks,
  async (params, thunkAPI) => {
    try {
      const res = await fetchTasksAPI(params);
      return res.data;
    } catch {
      return thunkAPI.rejectWithValue("Failed to load tasks");
    }
  }
);

export const createTask = createAsyncThunk(
  ROUTES.apiURL.createTask,
  async (data, thunkAPI) => {
    try {
      const res = await createTaskAPI(data);
      return res.data;
    } catch {
      return thunkAPI.rejectWithValue("Failed to create task");
    }
  }
);

export const updateTask = createAsyncThunk(
  ROUTES.apiURL.updateTask,
  async ({ id, data }, thunkAPI) => {
    try {
      const res = await updateTaskAPI({ id, data });
      return res.data;
    } catch {
      return thunkAPI.rejectWithValue("Failed to update task");
    }
  }
);

export const deleteTask = createAsyncThunk(
  ROUTES.apiURL.deleteTask,
  async (id, thunkAPI) => {
    try {
      await deleteTaskAPI(id);
      return id;
    } catch {
      return thunkAPI.rejectWithValue("Failed to delete task");
    }
  }
);

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    clearTasks: (state) => {
      state.items = [];
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(createTask.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const idx = state.items.findIndex((t) => t._id === action.payload._id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t._id !== action.payload);
      });
  }
});

export const { clearTasks } = taskSlice.actions;
export default taskSlice.reducer;
