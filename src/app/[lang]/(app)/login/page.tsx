import LoginForm from "@/components/app/login-form";

export default function LoginPage() {
  return (
    <div
      className="h-screen flex justify-center items-center bg-gradient-radial"
      style={{
        background:
          "radial-gradient(circle, rgba(170, 255, 184, 0.75) 0%, rgba(4, 226, 255, 0.75) 100%)",
      }}
    >
      <LoginForm />
    </div>
  );
}
