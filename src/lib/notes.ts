import axios from "axios";

const API_URL = "http://localhost:5000/api/notes";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return {
    Authorization: `Bearer ${token}`,
  };
};

// =======================
// NOTE PAYLOAD TYPE
// =======================
export interface NotePayload {
  title: string;
  content: string;
  pinned: boolean;
  color: string;

  // ⬇️ TAMBAHAN (FIX ERROR)
  important?: boolean;
  tags?: string[];
  archived?: boolean;
}

// =======================
// GET NOTES
// =======================
export const getNotes = async () => {
  const res = await axios.get(API_URL, {
    headers: getAuthHeader(),
  });
  return res.data;
};

// =======================
// CREATE NOTE
// =======================
export const createNote = async (note: NotePayload) => {
  const res = await axios.post(API_URL, note, {
    headers: {
      ...getAuthHeader(),
      "Content-Type": "application/json",
    },
  });
  return res.data;
};

// =======================
// UPDATE NOTE
// =======================
export const updateNote = async (
  id: string,
  note: Partial<NotePayload>
) => {
  const res = await axios.put(`${API_URL}/${id}`, note, {
    headers: {
      ...getAuthHeader(),
      "Content-Type": "application/json",
    },
  });
  return res.data;
};

// =======================
// DELETE NOTE
// =======================
export const deleteNote = async (id: string) => {
  await axios.delete(`${API_URL}/${id}`, {
    headers: getAuthHeader(),
  });
};
