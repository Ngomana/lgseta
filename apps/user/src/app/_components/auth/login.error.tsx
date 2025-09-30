"use client";

export default function LoginError() {
  return (
    <div className="flex flex-col items-center justify-center">
        <div className="error-message">
            <i className="bx bxs-lock text-[2rem]"></i>
            Login Failed. Check your credentials and try again.
        </div>
    </div>
  );
}
