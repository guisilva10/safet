"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/app/_components/ui/form";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { Input } from "@/app/_components/ui/input";
import { Button } from "@/app/_components/ui/button";
import { useRouter } from "next/navigation";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import { SignInFormData, signInSchema } from "../schemas/sign-in-schema";
import { useState, useTransition } from "react";
import { EyeIcon, Loader2Icon, LogInIcon } from "lucide-react";

export const SignInForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const form = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: SignInFormData) => {
    startTransition(async () => {
      await authClient.signIn.email(
        {
          email: values.email,
          password: values.password,
          callbackURL: "/app",
        },
        {
          onSuccess: (data) => {
            console.log(data);
            toast.success("Seja bem vindo!");
            router.push("/app");
          },
          onError: (error) => {
            console.log(error);
            toast.error("Erro ao realizar login");

            if (error?.response?.status === 401) {
              toast.error("Email ou senha inválidos");
            }
          },
        },
      );
    });
  };

  return (
    <div className="w-full">
      <Card>
        <CardHeader>
          <CardTitle>Entrar</CardTitle>
          <CardDescription>
            Informe suas credenciais para continuar
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4 p-6"
          >
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="Digite seu email" {...field} />
                  </FormControl>
                  <FormDescription>Email de exibição.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Senha</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        placeholder="Digite sua senha"
                        {...field}
                        className="pr-10"
                        type={showPassword ? "text" : "password"}
                      />
                      <span className="absolute top-1/2 right-3 -translate-y-1/2">
                        <EyeIcon
                          className="text-muted-foreground size-5"
                          onClick={() => setShowPassword(!showPassword)}
                        />
                      </span>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? (
                <p className="flex items-center gap-2">
                  Entrando
                  <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
                </p>
              ) : (
                <p className="flex items-center gap-2">
                  Entrar <LogInIcon />
                </p>
              )}
            </Button>
          </form>
        </Form>
      </Card>
    </div>
  );
};
