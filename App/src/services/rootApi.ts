import axios from "axios";
import {getAuthToken} from "@/utils/localStorage";
import { API_URL } from "@env";

const baseUrl = API_URL;
const token = await getAuthToken();

export const apiAxios = axios.create({
  withCredentials: true,
  baseURL: `${baseUrl}`,
  headers: {
    'Content-Type': 'application/json',
    "Authorization": token ? `Bearer ${token}` : ""
  }
});

apiAxios.interceptors.request.use(async (request) => {
    return request
  },(error) => {
    return Promise.reject(error)
  }
);

apiAxios.interceptors.response.use(function (response) {
  return response;
}, function (error) {
  return Promise.reject(error);
});
