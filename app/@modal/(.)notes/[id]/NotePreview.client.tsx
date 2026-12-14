"use client";

import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

import { fetchNoteById } from "@/lib/api/clientApi";
import Modal from "@/components/Modal/Modal";
import styles from "@/app/(private routes)/notes/[id]/NoteDetails.module.css";


interface NotePreviewClientProps {
  id: string;
}

export default function NotePreviewClient({
  id,
}: NotePreviewClientProps) {
  const router = useRouter();

  const {
    data: note,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
    refetchOnMount: false,
  });

  return (
    <Modal onClose={() => router.back()}>
      <main className={styles.container}>
        {isLoading && (
          <p className={styles.content}>Loading note...</p>
        )}

        {isError && (
          <p className={styles.content}>Error loading note.</p>
        )}

        {note && (
          <article className={styles.card}>
            <h1 className={styles.title}>{note.title}</h1>
            <p className={styles.content}>{note.content}</p>

            <div className={styles.footer}>
              <span className={styles.tag}>{note.tag}</span>
            </div>
          </article>
        )}
      </main>
    </Modal>
  );
}
