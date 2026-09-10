"use client";

import { useAuth } from "@/src/context/AuthContext";
import Link from "next/link";

export default function ProfilePage() {
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <p>يلزم تسجيل الدخول لعرض الملف الشخصي.</p>
        <Link href="/login" className="mt-4 inline-block font-bold text-pink-deep">
          دخول
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-12">
      <div className="rounded-[2rem] border border-pink/30 bg-white p-8">
        <h1 className="text-3xl font-extrabold">ملفي</h1>
        <dl className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">الاسم</dt>
            <dd className="font-bold">{user.fullname}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">البريد</dt>
            <dd className="font-bold">{user.email}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">الهاتف</dt>
            <dd className="font-bold">{user.phoneNumber}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">الدور</dt>
            <dd className="font-bold">{user.roleName || "User"}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={logout}
          className="mt-8 w-full rounded-full bg-pink py-3 font-bold"
        >
          تسجيل الخروج
        </button>
      </div>
    </div>
  );
}
