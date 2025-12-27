import api from "./api";

interface AuthResponse {
  token: string;
}

export const login = async (email: string, password: string) => {
  const res = await api.post("/api/auth/login", { email, password });

  if (res.data.token) {
    localStorage.setItem("token", res.data.token);
  } else {
    throw new Error("Token not found in response");
  }

  return res.data;
};

export const register = async (name: string, email: string, password: string) => {
  const res = await api.post("/api/auth/register", {
    name,
    email,
    password,
  });
  return res.data;
};


export const logout = () => {
  localStorage.removeItem("token");
  window.location.href = "/login";
};

export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

export const getMe = async () => {
  const res = await api.get("/api/auth/me");
  return res.data;
};

export const updateProfile = async (name: string) => {
  const res = await api.put("/api/auth/me", { name });
  return res.data;
};

export const deleteAccount = async () => {
  const res = await api.delete("/api/auth/me");
  return res.data;
};

export const forgotPassword = async (email: string) => {
  const res = await api.post("/api/auth/forgot-password", { email });
  return res.data;
};

export const resetPassword = async (
  token: string,
  password: string
) => {
  const res = await api.post(`/api/auth/reset-password/${token}`, {
    password,
  });
  return res.data;
};