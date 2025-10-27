import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/products",
});

export const getAllData = async () => {
  return api.get("/");
};
export const getDatById = async (id) => {
  return api.get(`/${id}`);
};
export const updateData = async (id, product) => {
  return api.patch(`/${id}`, product);
};
export const addData = async (product) => {
  return api.post("/", product);
};
export const deleteData = async (id) => {
  return api.delete(`/${id}`);
};
