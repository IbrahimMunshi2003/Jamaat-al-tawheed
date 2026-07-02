import api from "../api/axios";

export const getVideos = async () => {
  const res = await api.get("/videos");
  return res;
};

export const addVideo = async (data) => {
  const res = await api.post("/videos", data);
  return res;
};

export const deleteVideo = async (id) => {
  const res = await api.delete(`/videos/${id}`);
  return res;
};