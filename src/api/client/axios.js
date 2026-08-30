import axios from "axios";

const axiosClient = axios.create({
    baseURL: "https://fakestoreapi.com",
    timeout: 15000,
    headers: {
        "Content-Type": "application/json",
    },
});

export default axiosClient;