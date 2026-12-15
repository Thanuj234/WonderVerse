import api from "./api";
export const getNotifications=async(category="ALL",page=0)=>(await api.get("/notifications",{params:{category,page}})).data;
export const getNotificationCount=async()=>(await api.get("/notifications/unread")).data.unread;
export const readNotification=async id=>{await api.put(`/notifications/${id}/read`);window.dispatchEvent(new Event("wv:notifications"));};
export const readAllNotifications=async()=>{await api.put("/notifications/read-all");window.dispatchEvent(new Event("wv:notifications"));};
