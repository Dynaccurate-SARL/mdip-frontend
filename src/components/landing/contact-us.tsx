"use client";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "@/components/ui/label-error-input";
import TextInput from "@/components/ui/text-input";
import { Button } from "@/components/ui/button";
import { PageTitle } from "../ui/custom-texts";

//all provisory

const contactZodSchema = () =>
  z.object({
    firstname: z.string().trim().min(1, "Required"),
    lastName: z.string().trim().min(1, "Required"),
    email: z.string().email().trim(),
    message: z.string().optional(),
  });

type ContactUsFormSchema = z.infer<
  ReturnType<typeof contactZodSchema>
>;

export default function ContactUs() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactUsFormSchema>({
    reValidateMode: "onChange",
    resolver: zodResolver(contactZodSchema()),
  });

  async function contactUs() {
    console.log('')
  }

  return (
      <div className="w-full md:w-2/3">
        <form onSubmit={handleSubmit(contactUs)} className="bg-white rounded-lg p-4 border">
          <PageTitle>Contact Us</PageTitle>
          <div className="flex flex-col">
            <Input
              helper={errors.firstname?.message}
              label="First name*"
              {...register("firstname")}
              defaultValue={""}
            />
            <Input
              helper={errors.lastName?.message}
              label="Last Name*"
              {...register("lastName")}
              defaultValue={""}
            />
            <Input
              helper={errors.email?.message}
              label="E-mail*"
              {...register("email")}
              defaultValue={""}
            />
            <TextInput
              label="Message"
              {...register("message")}
              defaultValue={""}
            />
            <Button
              type="submit"
              className="bg-sky-500 hover:bg-sky-700/90 text-white h-9 w-full sm:w-1/4 mt-5 ml-auto mr-0"
              disabled={isSubmitting}
            >
              Submit
            </Button>
          </div>

        </form>
      </div>
  )
}