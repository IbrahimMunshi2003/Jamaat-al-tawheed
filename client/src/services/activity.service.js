import api from "../api/axios";

export const getActivities = async () => {
    const res = await api.get("/activities");
    return res.data;
};

export const addActivity = async (data) => {
    const res = await api.post("/activities", data);
    return res.data;
};

export const updateActivity = async (id, data) => {
    const res = await api.put(`/activities/${id}`, data);
    return res.data;
};

export const deleteActivity = async (id) => {
    const res = await api.delete(`/activities/${id}`);
    return res.data;
};