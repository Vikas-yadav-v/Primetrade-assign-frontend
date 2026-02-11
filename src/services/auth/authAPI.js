import { ROUTES } from "../../constants/routes";
import api from "../axios";

export const registerUserAPI = (data) => api.post(ROUTES.apiURL.REGISTER, data);
export const loginUserAPI = (data) => api.post(ROUTES.apiURL.LOGIN, data);
export const fetchMeAPI = () => api.get(ROUTES.apiURL.FETCH_ME);
