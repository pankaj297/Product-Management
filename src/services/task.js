import API from "../api/axios"; // Correctly import the pre-configured axios instance


export const getTasksByUserAndCategory = (userId, categoryId) => {
  return API.get(`/api/tasks/user/${userId}/category/${categoryId}`);
};

// export const addTask = (userId, categoryId, task) => {
//   return API.post(
//     `/api/tasks/add?userId=${userId}&categoryId=${categoryId}`,
//     task,
//     { headers: { "Content-Type": "application/json" } }
//   );
// };


export const addTask = (userId, categoryId, task) => {
  // Build the URL safely
  let url = `/api/tasks/add?userId=${userId}`;
  if (categoryId && categoryId !== "null") {
    url += `&categoryId=${categoryId}`;
  }

  return API.post(url, task, {
    headers: { "Content-Type": "application/json" },
  });
};

export const getTasksByUser = (userId) => {
  return API.get(`/api/tasks/user/${userId}`);
};

export const getTasksByCategoryName = (categoryName) => {
  return API.get(`/api/tasks/category/${encodeURIComponent(categoryName)}`);
};

export const updateTask = (task) => {
  return API.put(`/api/tasks/update`, task);
};

export const deleteTask = (id) => {
  return API.delete(`/api/tasks/delete/${id}`);
};
