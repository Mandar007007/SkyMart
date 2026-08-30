import axiosClient from "../client";

class ApiClient {

    get(url, params = {}) {
        return axiosClient.get(url, { params });
    }

    post(url, body = {}) {
        return axiosClient.post(url, body);
    }

    put(url, body = {}) {
        return axiosClient.put(url, body);
    }

    patch(url, body = {}) {
        return axiosClient.patch(url, body);
    }

    delete(url) {
        return axiosClient.delete(url);
    }

}

export default new ApiClient();