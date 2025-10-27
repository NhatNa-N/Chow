import axios, { AxiosInstance } from "axios";


const getAxiosClient = (): AxiosInstance => {
  const axiosInstance = axios.create({
    headers: {
      "ngrok-skip-browser-warning": "true",
    },
  });


  return axiosInstance;
};

export default getAxiosClient;
