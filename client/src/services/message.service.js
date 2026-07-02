import api from "../api/axios";

export const sendMessage = async (data) => {

    const res = await api.post("/messages", data);

    return res.data;

};

export const getMessages = async () => {

    const res = await api.get("/messages");

    return res.data;

};

export const getMessage = async (id) => {

    const res = await api.get(`/messages/${id}`);

    return res.data;

};

export const markAsRead = async (id) => {

    const res = await api.put(`/messages/${id}/read`);

    return res.data;

};

export const deleteMessage = async (id) => {

    const res = await api.delete(`/messages/${id}`);

    return res.data;

};