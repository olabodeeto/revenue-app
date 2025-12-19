import axios from "axios";
import { getStoredAuthToken } from "./authToken";
import { toast } from "react-toastify";

interface PropT {
  [x: string]: any;
}

export let API_URL =
  import.meta.env.VITE_API_URL ||
  "https://pay-rev-api-e4jo7.ondigitalocean.app";
const defaults = {
  baseURL: API_URL,
  headers: (token?: string) => ({
    Accept: "application/json",
    "Content-Type": "application/json",

    "x-api-client": "api",
    //"Access-Control-Allow-Origin": "*",
    //"Access-Control-Allow-Methods": "GET,PUT,POST,DELETE,PATCH,OPTIONS",
    Authorization: token ? `Bearer ${token}` : undefined,
  }),
  error: {
    code: "INTERNAL_ERROR",
    message:
      "Something went wrong. Please check your internet connection or contact our support.",
    status: 503,
    data: {},
  },
};

const api = async (
  method: string,
  url?: string,
  variables?: any,
  extraInfo?: any
) => {
  try {
    // console.log(defaults.headers(), "headers");
    let token = await getStoredAuthToken();

    let headers = defaults.headers(token);
    if (extraInfo === "image") {
      headers["Content-Type"] = "multipart/form-data";
    }
    let apiInstance = axios.create({
      headers,
    });
    let apiObject: PropT = {
      headers,
      method,
      url: `${defaults.baseURL}${url}`,

      data: method !== "get" ? variables : undefined,
      params: ["get", "delete"].includes(method) ? variables : undefined,
    };
    let { data } = await apiInstance(apiObject);
    return data;
  } catch (err: any) {
    console.error(err);
    if (err.response) {
      throw String(err.response?.data?.message);
    }
    throw String(err.message);
    console.error(err);
  }
};

export default <PropT>{
  get: (...args: any) => api("get", ...args),
  post: (...args: any) => api("post", ...args),
  put: (...args: any) => api("put", ...args),
  patch: (...args: any) => api("patch", ...args),
  delete: (...args: any) => api("delete", ...args),
};
