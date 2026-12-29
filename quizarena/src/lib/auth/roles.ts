import type { UserRole } from "@/types/database";

export function isAdmin(role: UserRole | null | undefined): boolean {
  return role === "admin";
}

export function isTeacherOrAdmin(role: UserRole | null | undefined): boolean {
  return role === "teacher" || role === "admin";
}
