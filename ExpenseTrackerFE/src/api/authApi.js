
import api from "./axios";

export const registerUser = (data) => {
  return api.post("auth/register", data);
};

export const loginUser = (data) => {
  return api.post("auth/login", data);
};

// UPDATE PROFILE
export const updateProfile = (data) => {
  return api.put("auth/profile", data);
};
// CHANGE PASSWORD
export const changePassword = (data) => {
  return api.put("auth/change-password", data);
};