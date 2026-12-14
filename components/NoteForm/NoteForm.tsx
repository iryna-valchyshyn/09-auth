"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { createNote } from "@/lib/api/clientApi";
import { useNoteStore } from "../../lib/store/noteStore";
import type { CreateNoteData, NoteTag } from "../../types/note";

import css from "./NoteForm.module.css";

export default function NoteForm() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const draft = useNoteStore((state) => state.draft);
  const setDraft = useNoteStore((state) => state.setDraft);
  const clearDraft = useNoteStore((state) => state.clearDraft);

  const mutation = useMutation({
    mutationFn: (newNote: CreateNoteData) => createNote(newNote),

    onSuccess: async () => {
      clearDraft();

      await queryClient.invalidateQueries({
        queryKey: ["notes"],
      });

      router.push("/notes/filter/all");
    },
  });

  const formAction = async (formData: FormData) => {
    const newNote: CreateNoteData = {
      title: String(formData.get("title") ?? "").trim(),
      content: String(formData.get("content") ?? "").trim(),
      tag: String(formData.get("tag") ?? "Todo") as NoteTag,
    };

    await mutation.mutateAsync(newNote);
  };

  return (
    <form className={css.form} action={formAction}>
      <label className={css.label} htmlFor="note-title">
        Title
      </label>
      <input
        id="note-title"
        name="title"
        type="text"
        className={css.input}
        placeholder="Enter note title"
        value={draft.title}
        required
        onChange={(event) => setDraft({ title: event.target.value })}
      />

      <label className={css.label} htmlFor="note-content">
        Content
      </label>
      <textarea
        id="note-content"
        name="content"
        className={css.textarea}
        placeholder="Write your note..."
        rows={5}
        value={draft.content}
        onChange={(event) => setDraft({ content: event.target.value })}
      />

      <label className={css.label} htmlFor="note-tag">
        Category
      </label>
      <select
        id="note-tag"
        name="tag"
        className={css.select}
        value={draft.tag}
        onChange={(event) =>
          setDraft({ tag: event.target.value as NoteTag })
        }
      >
        <option value="Todo">Todo</option>
        <option value="Work">Work</option>
        <option value="Personal">Personal</option>
        <option value="Meeting">Meeting</option>
        <option value="Shopping">Shopping</option>
      </select>

      {mutation.isError && (
        <p className={css.error}>
          Failed to create note. Please try again.
        </p>
      )}

      <div className={css.actions}>
        <button
          className={css.cancelButton}
          type="button"
          onClick={() => router.back()}
        >
          Cancel
        </button>

        <button
          className={css.submitButton}
          type="submit"
          disabled={mutation.isPending}
        >
          {mutation.isPending ? "Creating..." : "Create note"}
        </button>
      </div>
    </form>
  );
}