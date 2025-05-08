"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import emailjs, { EmailJSResponseStatus } from "@emailjs/browser";
import { toast } from "sonner";
import { getOrCreateCookie } from "@/lib/cookies";

const formSchema = z.object({
  firstName: z.string().trim().min(1, "Required"),
  lastName: z.string().trim().min(1, "Required"),
  email: z.string().email().trim(),
  message: z.string().min(1, "Required"),
});

type FormValues = z.infer<typeof formSchema>;

export default function ContactUs() {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      message: "",
    },
  });

  const serviceID = process.env.NEXT_PUBLIC_EMAIL_JS_SERVICE_ID;
  const templateID = process.env.NEXT_PUBLIC_EMAIL_JS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAIL_JS_PUBLIC_KEY;

  if (!serviceID || !templateID || !publicKey) {
    return <div className="hidden">EmailJS missing configuration</div>;
  }

  function onSubmit(data: FormValues) {
    if (serviceID && templateID && publicKey) {
      const appId = getOrCreateCookie('_')
      emailjs
        .send(
          serviceID,
          templateID,
          {
            firstname: data.firstName,
            lastName: data.lastName,
            email: data.email,
            message: data.message,
          },
          {
            publicKey,
            // Do not allow headless browsers
            blockHeadless: true,
            limitRate: {
              // Set the limit rate for the application
              id: appId,
              // Allow 1 request per 5 minutes
              throttle: 5 * 1000 * 60,
            },
          }
        )
        .then(() => {
          toast.success("Message sent successfully!");
        })
        .catch((error: EmailJSResponseStatus) => {
          toast.warning(`${error.text}. Try again later!`);
        });
    }
  }

  return (
    <div className="flex justify-center mb-20">
      <div className="w-full lg:w-4/6">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl text-sky-600 text-center">
              Contact Us
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4"
              >
                <div className="flex w-full space-x-4">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem className="space-y-1 w-2/4">
                        <FormLabel className="gap-1">First name*</FormLabel>
                        <FormControl>
                          <Input placeholder="" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem className="space-y-1 w-2/4">
                        <FormLabel className="gap-1">Last name*</FormLabel>
                        <FormControl>
                          <Input placeholder="" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="space-y-1 w-full">
                      <FormLabel className="gap-1">E-mail*</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="gap-1">Message*</FormLabel>
                      <FormControl>
                        <Textarea className="w-full h-32" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex justify-end">
                  <Button
                    type="submit"
                    variant="defaultIndigo"
                    className="w-full sm:w-1/4 ml-auto mr-0"
                  >
                    {form.formState.isSubmitting ? "Submitting..." : "Submit"}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
