
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getMe } from "@/lib/api/serverApi";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Profile | NoteHub",
  description: "Your NoteHub profile",
};

export default async function ProfilePage() {
  const user = await getMe();

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>Profile</h1>

        <div className={styles.avatarWrapper}>
          <Image
            src={user.avatar}
            alt="User avatar"
            width={120}
            height={120}
            className={styles.avatar}
          />
        </div>

        <div className={styles.info}>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Username:</strong> {user.username}
          </p>
        </div>

        <Link href="/profile/edit" className={styles.editButton}>
          Edit profile
        </Link>
      </div>
    </main>
  );
}
