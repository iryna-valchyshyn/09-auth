
import type { AxiosResponse } from "axios";
import api from "./apiClient";
import type { Note, CreateNoteData } from "@/types/note";
import type { User } from "@/types/user";

export interface FetchNotesParams {
  page: number;
  perPage: number;
  search?: string;
  tag?: string;
}

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

export interface AuthData {
  email: string;
  password: string;
}

export interface UpdateUserData {
  username: string;
}

export async function fetchNotes({
  page,
  perPage,
  search = "",
  tag,
}: FetchNotesParams): Promise<FetchNotesResponse> {
  const response: AxiosResponse<FetchNotesResponse> = await api.get(
    "/notes",
    {
      params: {
        page,
        perPage,
        ...(search.trim() ? { search: search.trim() } : {}),
        ...(tag && tag !== "all" ? { tag } : {}),
      },
    },
  );

  return response.data;
}

export async function fetchNoteById(id: string): Promise<Note> {
  const response: AxiosResponse<Note> = await api.get(`/notes/${id}`);
  return response.data;
}

export async function createNote(data: CreateNoteData): Promise<Note> {
  const response: AxiosResponse<Note> = await api.post("/notes", data);
  return response.data;
}

export async function deleteNote(id: string): Promise<Note> {
  const response: AxiosResponse<Note> = await api.delete(`/notes/${id}`);
  return response.data;
}

export async function register(data: AuthData): Promise<User> {
  const response: AxiosResponse<User> = await api.post(
    "/auth/register",
    data,
  );
  return response.data;
}

export async function login(data: AuthData): Promise<User> {
  const response: AxiosResponse<User> = await api.post("/auth/login", data);
  return response.data;
}

export async function logout(): Promise<void> {
  await api.post("/auth/logout");
}

export async function checkSession(): Promise<boolean> {
  try {
    await api.get("/auth/session");
    return true;
  } catch {
    return false;
  }
}

export async function getMe(): Promise<User> {
  const response: AxiosResponse<User> = await api.get("/users/me");
  return response.data;
}

export async function updateMe(data: UpdateUserData): Promise<User> {
  const response: AxiosResponse<User> = await api.patch("/users/me", data);
  return response.data;
}
