import api from "./api";

// DISCOVER PEOPLE

export const discoverPeople = async (keyword = "") => {

  const response = await api.get(
    "/connect/discover",
    {
      params: { keyword },
    }
  );

  return response.data;
};

// CONNECTIONS

export const getConnections = async () => {

  const response = await api.get(
    "/connect/connections"
  );

  return response.data;
};

// SEND REQUEST

export const sendFriendRequest = async userId => {

  const response = await api.post(
    `/connect/requests/${userId}`
  );

  return response.data;
};

// ACCEPT REQUEST

export const acceptFriendRequest = async id => {

  const response = await api.put(
    `/connect/requests/${id}/accept`
  );

  return response.data;
};

// REJECT REQUEST

export const rejectFriendRequest = async id => {

  return api.put(
    `/connect/requests/${id}/reject`
  );
};

// CANCEL REQUEST

export const cancelFriendRequest = async id => {

  return api.put(
    `/connect/requests/${id}/cancel`
  );
};

// REMOVE CONNECTION

export const removeConnection = async id => {

  return api.delete(
    `/connect/connections/${id}`
  );
};

// GET MESSAGES

export const getMessages = async (
  userId,
  page = 0
) => {

  const response = await api.get(
    `/connect/messages/${userId}`,
    {
      params: { page },
    }
  );

  return response.data;
};

// SEND MESSAGE

export const sendPrivateMessage = async (
  userId,
  content
) => {

  const response = await api.post(
    `/connect/messages/${userId}`,
    { content }
  );

  return response.data;
};

// MARK AS READ

export const markMessagesRead = async userId => {

  return api.put(
    `/connect/messages/${userId}/read`
  );
};

// UNREAD COUNT

export const getUnreadCount = async () => {

  const response = await api.get(
    "/connect/messages/unread"
  );

  return response.data;
};