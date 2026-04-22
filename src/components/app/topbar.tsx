"use client";

import { useEffect, useState } from "react";
import { Bell, Plus, Search, Settings, LogOut, User } from "lucide-react";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase/client";
import {
  Dropdown,
  DropdownMenu,
  DropdownItem,
  DropdownDivider,
  DropdownLabel,
} from "@/components/ui/dropdown";

type TopbarProps = {
  userName?: string;
  userEmail?: string;
  userInitials?: string;
};

export default function Topbar({
  userName = "Michael Martinez",
  userEmail = "michael@weaklinks.com",
  userInitials = "M",
}: TopbarProps) {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<{
    email: string;
    name: string;
    initials: string;
  } | null>(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        const email = user.email || "";
        const name = user.displayName || email.split("@")[0];
        const initials = name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase()
          .slice(0, 2);

        setCurrentUser({
          email,
          name,
          initials,
        });
      } else {
        setCurrentUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const user = currentUser || { email: userEmail, name: userName, initials: userInitials };

  return (
    <header className="border-b border-gray-200 bg-[#fafafa] px-4 py-4 md:px-6">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex min-w-0 flex-1 items-center">
          <div className="flex h-11 w-full max-w-[420px] items-center gap-3 border border-gray-200 bg-white px-4">
            <Search className="h-4 w-4 shrink-0 text-gray-400" />
            <input
              type="text"
              placeholder="Quick search"
              className="h-full w-full border-0 bg-transparent text-[14px] text-black outline-none placeholder:text-gray-400"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 md:gap-3 xl:justify-end">
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center border border-gray-200 bg-white text-black transition hover:bg-gray-50"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
          </button>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center border border-gray-200 bg-white text-black transition hover:bg-gray-50"
            aria-label="Settings"
          >
            <Settings className="h-4 w-4" />
          </button>

          <Dropdown
            trigger={
              <>
                <div className="flex h-7 w-7 items-center justify-center bg-black text-[11px] font-medium text-white">
                  {user.initials}
                </div>
                <div className="hidden min-w-0 sm:block">
                  <p className="truncate text-[13px] font-medium text-black">
                    {user.name.split(" ")[0]}
                  </p>
                  <p className="truncate text-[12px] text-gray-500">
                    {user.email}
                  </p>
                </div>
              </>
            }
          >
            <DropdownMenu>
              <DropdownLabel>Account</DropdownLabel>
              <DropdownItem onClick={() => router.push("/settings")}>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Profile Settings
                </div>
              </DropdownItem>
              <DropdownDivider />
              <DropdownItem onClick={handleLogout} isDestructive>
                <div className="flex items-center gap-2">
                  <LogOut className="h-4 w-4" />
                  Sign out
                </div>
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>

          <button type="button" className="button-primary h-9 px-3 text-[13px]">
            <Plus className="h-4 w-4" />
            Analyze
          </button>
        </div>
      </div>
    </header>
  );
}