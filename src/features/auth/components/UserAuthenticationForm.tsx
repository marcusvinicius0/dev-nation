"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/Button";
import { Icons } from "@/components/Icons";
import { useToast } from "@/hooks/use-toast";

type UserAuthenticationFormProps = React.HTMLAttributes<HTMLDivElement>;

export function UserAuthenticationForm({
  className,
  ...props
}: UserAuthenticationFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const loginWithGoogle = async () => {
    setIsLoading(true);
    try {
      await signIn("google");
    } catch {
      toast({
        title: "Ocorreu um problema.",
        description: "Não foi possível entrar com o Google.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn("flex justify-center", className)} {...props}>
      <Button
        onClick={loginWithGoogle}
        isLoading={isLoading}
        size="sm"
        className="w-full"
        variant="subtle"
      >
        {isLoading ? null : <Icons.google className="h-4 w-4 mr-2" />}
        Google
      </Button>
    </div>
  );
}
