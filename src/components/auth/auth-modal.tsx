"use client";

import { FormEvent, useState } from "react";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db, googleProvider } from "@/lib/firebase/client";

type AuthModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function AuthModal({ open, onClose }: AuthModalProps) {
  const router = useRouter();

  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  async function saveUserProfile(user: {
    uid: string;
    email: string | null;
    displayName?: string | null;
    photoURL?: string | null;
  }) {
    try {
      await setDoc(
        doc(db, "users", user.uid),
        {
          uid: user.uid,
          email: user.email ?? "",
          name: user.displayName ?? "",
          photoURL: user.photoURL ?? "",
          updatedAt: serverTimestamp(),
          createdAt: serverTimestamp(),
        },
        { merge: true }
      );
    } catch (profileError) {
      console.error("Profile save failed:", profileError);
    }
  }

  function getFirebaseErrorMessage(err: unknown) {
    if (
      typeof err === "object" &&
      err !== null &&
      "code" in err &&
      typeof (err as { code?: string }).code === "string"
    ) {
      const code = (err as { code: string }).code;

      switch (code) {
        case "auth/invalid-email":
          return "Invalid email address.";
        case "auth/user-not-found":
          return "No account found with that email.";
        case "auth/wrong-password":
          return "Incorrect password.";
        case "auth/email-already-in-use":
          return "That email is already in use.";
        case "auth/weak-password":
          return "Password should be at least 6 characters.";
        case "auth/popup-closed-by-user":
          return "Google sign-in was closed before finishing.";
        case "auth/popup-blocked":
          return "Popup was blocked by the browser.";
        case "auth/unauthorized-domain":
          return "This domain is not authorized in Firebase yet.";
        default:
          return code;
      }
    }

    if (err instanceof Error) return err.message;
    return "Something went wrong. Please try again.";
  }

  async function handleEmailAuth(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      let user;

      if (mode === "signup") {
        const result = await createUserWithEmailAndPassword(auth, email, password);
        user = result.user;
      } else {
        const result = await signInWithEmailAndPassword(auth, email, password);
        user = result.user;
      }

      void saveUserProfile(user);

      setEmail("");
      setPassword("");
      onClose();
      router.push("/app");
    } catch (err: unknown) {
      console.error("Email auth error:", err);
      setError(getFirebaseErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleAuth() {
    setLoading(true);
    setError("");

    try {
      const result = await signInWithPopup(auth, googleProvider);

      void saveUserProfile(result.user);

      onClose();
      router.push("/app");
    } catch (err: unknown) {
      console.error("Google auth error:", err);
      setError(getFirebaseErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-md border border-gray-200 bg-white p-6 shadow-2xl">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <p className="text-[28px] font-medium tracking-[-0.04em] text-black">
              {mode === "signup" ? "Create your account" : "Welcome back"}
            </p>
            <p className="mt-2 text-[14px] leading-6 text-gray-500">
              Sign in to start analyzing workflows with WeakLinks.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center border border-gray-200 bg-white text-black"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleGoogleAuth}
          disabled={loading}
          className="button-secondary w-full disabled:opacity-60"
        >
          {loading ? "Please wait..." : "Continue with Google"}
        </button>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="text-[12px] uppercase tracking-[0.14em] text-gray-400">
            Or
          </span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        <form onSubmit={handleEmailAuth} className="space-y-4">
          <div>
            <label className="mb-2 block text-[13px] font-medium text-black">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-12 w-full border border-gray-200 bg-white px-4 text-[14px] text-black outline-none focus:border-black"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="mb-2 block text-[13px] font-medium text-black">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="h-12 w-full border border-gray-200 bg-white px-4 text-[14px] text-black outline-none focus:border-black"
              placeholder="Enter your password"
            />
          </div>

          {error ? (
            <p className="text-[13px] leading-6 text-red-600">{error}</p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="button-primary w-full disabled:opacity-60"
          >
            {loading
              ? "Please wait..."
              : mode === "signup"
              ? "Create account"
              : "Log in"}
          </button>
        </form>

        <div className="mt-5 text-center text-[14px] text-gray-500">
          {mode === "signup" ? "Already have an account?" : "Need an account?"}{" "}
          <button
            type="button"
            onClick={() => setMode(mode === "signup" ? "login" : "signup")}
            className="text-black underline underline-offset-4"
          >
            {mode === "signup" ? "Log in" : "Create one"}
          </button>
        </div>
      </div>
    </div>
  );
}