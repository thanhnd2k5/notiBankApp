import axios from "axios";
import {getAuthToken} from "@/utils/localStorage";
import { API_URL } from "@env";

const baseUrl = "http://10.0.2.2:3456";
const token = getAuthToken();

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
