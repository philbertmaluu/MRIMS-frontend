import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: 'https://cfmsprodev-api.nssf.go.tz/api'
});

export const axiosDownloadInstance = axios.create({
    baseURL: 'https://cfmsprodev-api.nssf.go.tz/'
});

export default axiosInstance;
