"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft, Lock, Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import Cookies from "js-cookie";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useContext, useState } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { UserContext } from "@/providers/user-provider";
import { api } from "@/services/api";
import Link from "next/link";

// Form validation schema
const formSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters" }),
});

type FormValues = z.infer<typeof formSchema>;

export default function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  const { update } = useContext(UserContext);
  const router = useRouter();

  // Initialize React Hook Form
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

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
      await update(json.access_token);
      return true;
    }
    form.setError("password", {
      type: "manual",
      message: "Invalid credentials",
    });
    form.setError("email", {
      type: "manual",
      message: "",
    });
    return false;
  }

  async function onSubmit(data: FormValues) {
    setIsLoading(true);
    const result = await doLogin(data.email, data.password);
    if (result) {
      router.push("/admin");
      return;
    }
    setIsLoading(false);
  }

  return (
    <div className="w-full max-w-md">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <Card className="shadow-2xl">
            <CardHeader className="space-y-1">
              <Link href="/" className="flex text-indigo-700 hover:underline">
                <ChevronLeft /> Back
              </Link>
              <CardTitle className="text-2xl font-bold text-center text-indigo-800">
                Sign In
              </CardTitle>
              <CardDescription className="text-center text-indigo-600">
                Sign in to access the platform
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-indigo-600">Email</FormLabel>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <FormControl>
                        <Input
                          placeholder="your@email.com"
                          className="pl-10"
                          autoComplete="off"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />

              <div className="space-y-2">
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-indigo-600">
                        Password
                      </FormLabel>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <FormControl>
                          <Input
                            type="password"
                            className="pl-10 pr-10"
                            autoComplete="off"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col">
              <Button
                type="submit"
                variant="defaultIndigo"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </Form>
    </div>
  );
}
