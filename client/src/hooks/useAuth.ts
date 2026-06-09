import { useSelector } from "react-redux";
import type { RootState } from "../app/store";

export function useAuth() {
  // TODO: wire up to auth feature slice
  const user = useSelector((_: RootState) => null);
  return { user, isAuthenticated: Boolean(user) };
}
