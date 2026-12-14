
import type { AxiosResponse } from "axios";
import apiClient from "./apiClient";
import type { CreateNoteData, Note } from "../../types/note";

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

export async function fetchNotes({
  page,
  perPage,
  search = "",
  tag,
}: FetchNotesParams): Promise<FetchNotesResponse> {
  const response: AxiosResponse<FetchNotesResponse> =
    await apiClient.get("/notes", {
      params: {
        page,
        perPage,
        ...(search.trim() ? { search: search.trim() } : {}),
        ...(tag && tag !== "all" ? { tag } : {}),
      },
    });

  return response.data;
}

export async function createNote(data: CreateNoteData): Promise<Note> {
  const response: AxiosResponse<Note> = await apiClient.post("/notes", data);
  return response.data;
}

export async function deleteNote(id: string): Promise<Note> {
  const response: AxiosResponse<Note> = await apiClient.delete(`/notes/${id}`);
  return response.data;
}

export async function fetchNoteById(id: string): Promise<Note> {
  const response: AxiosResponse<Note> = await apiClient.get(`/notes/${id}`);
  return response.data;
}
