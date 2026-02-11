
export const ROUTES = {
    baseURL: "http://localhost:5000/api",
    clientURL: {
        HOME: "/",
        LOGIN: "/login",
        SIGNUP: "/signup",
        DASHBOARD: "/dashboard",
        TASKS: "/dashboard/tasks"
    },
    apiURL: {
        AUTH: "/auth",
        LOGIN: "/auth/login",
        REGISTER: "/auth/register",
        TASKS: "/tasks",
        getTasks: "/tasks/fetch",
        createTask: "/tasks/create",
        updateTask: "/tasks/update",
        deleteTask: "/tasks/delete",
        FETCH_ME: "/auth/me"
    }
};
