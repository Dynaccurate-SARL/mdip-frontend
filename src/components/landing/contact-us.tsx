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

        <form 
          onSubmit={handleSubmit(contactUs)} 
          className="rounded-lg p-4 w-full border shadow-md bg-white/85"
        >
          <div>
            <PageTitle>Contact Us</PageTitle>
            <div className="flex flex-col">
              <Input
                helper={errors.firstname?.message}
                label="First name*"
                {...register("firstname")}
                defaultValue={""}
                inputBG="bg-white"
              />
              <Input
                helper={errors.lastName?.message}
                label="Last Name*"
                {...register("lastName")}
                defaultValue={""}
                inputBG="bg-white"
              />
              <Input
                helper={errors.email?.message}
                label="E-mail*"
                {...register("email")}
                defaultValue={""}
                inputBG="bg-white"
              />
              <TextInput
                label="Message"
                {...register("message")}
                defaultValue={""}
                inputBG="bg-white"
              />
              <Button
                type="submit"
                className="bg-sky-500 hover:bg-sky-700/90 text-white h-9 w-full sm:w-1/4 mt-5 ml-auto mr-0"
                disabled={isSubmitting}
              >
                Submit
              </Button>
            </div>
          </div>
        </form>

  )
}