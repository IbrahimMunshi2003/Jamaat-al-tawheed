import api from "../api/axios";

export const getVideos = () => api.get("/videos");

export const addVideo = (data) => api.post("/videos", data);

export const deleteVideo = (id) => api.delete(`/videos/${id}`);