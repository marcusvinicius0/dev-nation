import { AuthCard } from "@/features/auth";

export default function SignInPage() {
  return (
    <div className="h-full max-w-2xl mx-auto flex flex-col items-center justify-center">
      <AuthCard mode="signin" />
    </div>
  );
}
