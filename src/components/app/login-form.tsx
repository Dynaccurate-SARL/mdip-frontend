"use client";
import type React from "react";
import { useState } from "react";
import { useContext } from "react";
// import { UserContext } from "@/providers/user-provider";
import { Button } from "@/components/ui/button";
import Input from "../ui/label-error-input";
import Link from "next/link";
import Cookies from "js-cookie";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LoaderCircle, LockKeyhole, User } from "lucide-react";
import { api } from "@/services/api";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

const zodSchema = () =>
  z.object({
    username: z.string().min(1),
    password: z.string().min(1),
  });
type SigninFormSchema = z.infer<ReturnType<typeof zodSchema>>;

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<SigninFormSchema>({
    reValidateMode: "onChange",
    resolver: zodResolver(zodSchema()),
  });

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();
  // const { update } = useContext(UserContext);

  async function doLogin(username: string, password: string) {
    const res = await api("/login", {
      method: "POST",
      body: JSON.stringify({
        username,
        password,
      }),
    });
    if (res.status === 200) {
      const json = (await res.json()) as {
        access_token: string;
        refresh_token: string;
        token_type: string;
      };
      Cookies.set("x-access-token", json.access_token);
      Cookies.set("x-refresh-token", json.refresh_token);
      // await update(json.access_token);
      return true;
    }
    setError("password", {
      type: "manual",
      message: "Invalid credentials",
    });
    setError("username", {
      type: "manual",
      message: " ",
    });

    return false;
  }

  async function handleSignIn(data: SigninFormSchema) {
    const res = await doLogin(data.username, data.password);
    if (res) router.push("/app/patients");
  }

  const handleForgotPassword = () => {
    // Handle forgot password logic here
    console.log("Forgot password clicked");
  };

  return (
    <Card className="w-full max-w-md mx-auto shadow-lg ">
      <CardHeader className="space-y-1 px-4 sm:px-6">
        <CardTitle className="text-xl sm:text-2xl font-bold text-center text-indigo-700">
          Login
        </CardTitle>
        <CardDescription className="text-center text-sm sm:text-base">
          Enter your credentials to access the admin panel
        </CardDescription>
      </CardHeader>
      <CardContent className="px-4 sm:px-6">

      <form
        action="#"
        onSubmit={handleSubmit(handleSignIn)}
      >
        <Input
          className="w-full"
          type="username"
          autoComplete="username"
          helper={errors.username?.message}
          label="E-mail or username"
          {...register("username", {
            onChange: () => clearErrors(),
          })}
        />

        <Input
          className="w-full"
          type="password"
          autoComplete="password"
          helper={errors.password?.message}
          label="Password"
          {...register("password", {
            onChange: () => clearErrors(),
          })}
        />

        <Button
          type="submit"
          className={`w-full ${isSubmitting && "opacity-50"} bg-indigo-700 hover:bg-indigo-700/90 text-white mt-4`}
        >
          <div className="flex gap-2">
            <p>Login</p>
            <div>
              {isSubmitting && <LoaderCircle className="animate-spin" />}
            </div>
          </div>
        </Button>
      </form>
      </CardContent>
      <CardFooter className="flex flex-col gap-3 px-4 sm:px-6 pb-6">
        <button
          type="button"
          onClick={handleForgotPassword}
          className="text-xs sm:text-sm text-indigo-700 hover:underline self-center touch-manipulation"
        >
          Forgot Password?
        </button>
      </CardFooter>
    </Card>
  );
}
