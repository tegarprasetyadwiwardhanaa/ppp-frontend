import axios from "axios";

const API_URL = "http://localhost:5000/api/finance";

const authHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

// =======================
// TYPES
// =======================
export interface FinancePayload {
  amount: number;
  name: string;
  category: string;
  note?: string;
  type: "income" | "expense";
  date: string;
  time: string;

  // ⬇️ TAMBAHKAN INI
  archived?: boolean;
}

// =======================
// GET
// =======================
export const getFinance = async () => {
  const res = await axios.get(API_URL, {
    headers: authHeader(),
  });
  return res.data;
};

// =======================
// CREATE
// =======================
export const createFinance = async (data: FinancePayload) => {
  const res = await axios.post(API_URL, data, {
    headers: authHeader(),
  });
  return res.data;
};

// =======================
// UPDATE
// =======================
export const updateFinance = async (
  id: string,
  data: Partial<FinancePayload>
) => {
  const res = await axios.put(`${API_URL}/${id}`, data, {
    headers: authHeader(),
  });
  return res.data;
};

// =======================
// DELETE
// =======================
export const deleteFinance = async (id: string) => {
  await axios.delete(`${API_URL}/${id}`, {
    headers: authHeader(),
  });
};

interface Transaction {
  _id: string;
  name: string;   // ⬅️ BUKAN title
  amount: number;
  category: string;
  date: string;
  time: string;
  note?: string;
  archived?: boolean;
}

