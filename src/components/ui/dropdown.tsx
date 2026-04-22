"use client";

import { ReactNode, useRef, useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

type DropdownProps = {
  trigger: ReactNode;
  children: ReactNode;
  align?: "left" | "right";
};

export function Dropdown({
  trigger,
  children,
  align = "right",
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div ref={dropdownRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-11 items-center gap-3 border border-gray-200 bg-white px-3 transition hover:bg-gray-50"
      >
        {trigger}
        <ChevronDown className="h-4 w-4 text-gray-400" />
      </button>

      {isOpen && (
        <div
          className={`absolute top-full mt-1 min-w-[200px] border border-gray-200 bg-white shadow-lg ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {children}
        </div>
      )}
    </div>
  );
}

type DropdownMenuProps = {
  children: ReactNode;
};

export function DropdownMenu({ children }: DropdownMenuProps) {
  return <div className="py-1">{children}</div>;
}

type DropdownItemProps = {
  onClick: () => void;
  children: ReactNode;
  isDestructive?: boolean;
};

export function DropdownItem({
  onClick,
  children,
  isDestructive = false,
}: DropdownItemProps) {
  return (
    <button
      onClick={onClick}
      className={`block w-full px-4 py-2 text-left text-[13px] transition hover:bg-gray-50 ${
        isDestructive ? "text-red-600" : "text-gray-700"
      }`}
    >
      {children}
    </button>
  );
}

type DropdownDividerProps = Record<string, never>;

export function DropdownDivider({}: DropdownDividerProps) {
  return <div className="border-t border-gray-200" />;
}

type DropdownLabelProps = {
  children: ReactNode;
};

export function DropdownLabel({ children }: DropdownLabelProps) {
  return <div className="px-4 py-2 text-[12px] font-medium text-gray-500">{children}</div>;
}
