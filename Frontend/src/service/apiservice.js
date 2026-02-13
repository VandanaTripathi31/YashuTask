import axios from "axios";

axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL ?? "/";
axios.defaults.withCredentials = true;

export const uploadExcel = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  const response = await axios.post(`/upload/file`, formData);
  return response;
};

export const fetchCleanData = async () => {
  const response = await axios.get(`/data/list`);
  return response;
};

export const fetchYCodeReport = async () => {
  const res = await axios.get(`/data/report/y-code`);
  return res;
};

export const fetchHCodeReport = async () => {
  const res = await axios.get(`/data/report/h-code`);
  return res;
};

export const downloadCleanDataExcel = async () => {
  const response = await axios.get("/data/download", {
    responseType: "blob",
  });

  const url = window.URL.createObjectURL(new Blob([response.data]));

  const a = document.createElement("a");
  a.href = url;
  a.download = "clean_data.xlsx";
  document.body.appendChild(a);
  a.click();

  a.remove();
  window.URL.revokeObjectURL(url);
};
