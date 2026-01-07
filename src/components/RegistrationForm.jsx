import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const userSchema = z
  .object({
    name: z
      .string()
      .min(2, "Name must be at least 2 characters")
      .max(50, "Name must be less than 50 characters")
      .regex(/^[a-zA-Z\s]+$/, "Name can only contain letters and spaces"),
    phone: z
      .string()
      .regex(/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number"),
    email: z.string().email("Please enter a valid email address"),
    age: z.coerce
      .number()
      .int("Age must be a whole number")
      .min(18, "You must be at least 18 years old")
      .max(120, "Please enter a valid age"),
    isActive: z.boolean(),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[0-9]/, "Password must contain at least one number"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

function RegistrationForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid, isDirty },
    reset,
    watch,
  } = useForm({
    resolver: zodResolver(userSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      age: 18,
      isActive: true,
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data) => {
    console.log("Form submitted:", data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    alert(`Registration successful! Welcome ${data.name}`);
  };

  const password = watch("password");

  const getPasswordStrength = (pass) => {
    if (!pass)
      return {
        score: 0,
        text: "",
        color: "bg-gray-200",
        textColor: "text-gray-400",
      };
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    const strengthMap = [
      { text: "Very Weak", color: "bg-red-500", textColor: "text-red-500" },
      { text: "Weak", color: "bg-orange-500", textColor: "text-orange-500" },
      { text: "Fair", color: "bg-yellow-500", textColor: "text-yellow-500" },
      { text: "Good", color: "bg-blue-500", textColor: "text-blue-500" },
      { text: "Strong", color: "bg-green-500", textColor: "text-green-500" },
    ];
    return strengthMap[Math.min(score, strengthMap.length - 1)];
  };

  const passwordStrength = getPasswordStrength(password);

  // Common input styles
  const inputStyles = (error) => `
    mt-1 block w-full px-3 py-2 bg-white border rounded-md text-sm shadow-sm placeholder-slate-400
    focus:outline-none focus:ring-1 
    ${
      error
        ? "border-red-500 text-red-600 focus:border-red-500 focus:ring-red-500"
        : "border-slate-300 text-slate-900 focus:border-indigo-500 focus:ring-indigo-500"
    }
    disabled:bg-slate-50 disabled:text-slate-500 disabled:border-slate-200 disabled:shadow-none
  `;

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-2xl mx-auto bg-blue-300 rounded-xl shadow-md overflow-hidden p-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            User Registration
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Please fill in all required fields to create your account
          </p>
        </header>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Personal Information Section */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">
              Personal Information
            </h2>

            <div className="flex flex-col">
              <label
                htmlFor="name"
                className="text-sm font-medium text-gray-700">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="name"
                type="text"
                {...register("name")}
                placeholder="Enter your full name"
                className={inputStyles(errors.name)}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-gray-700">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  {...register("email")}
                  placeholder="example@domain.com"
                  className={inputStyles(errors.email)}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col">
                <label
                  htmlFor="phone"
                  className="text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  {...register("phone")}
                  placeholder="+1234567890"
                  className={inputStyles(errors.phone)}
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.phone.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
              <div className="flex flex-col">
                <label
                  htmlFor="age"
                  className="text-sm font-medium text-gray-700">
                  Age <span className="text-red-500">*</span>
                </label>
                <input
                  id="age"
                  type="number"
                  {...register("age")}
                  className={inputStyles(errors.age)}
                />
                {errors.age && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.age.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col pt-6">
                <div className="flex items-center space-x-3">
                  <input
                    id="isActive"
                    type="checkbox"
                    {...register("isActive")}
                    className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                  />
                  <label
                    htmlFor="isActive"
                    className="text-sm text-gray-700 font-medium">
                    Active account
                  </label>
                </div>
                <p className="mt-1 text-xs text-gray-500 italic">
                  Uncheck to activate later
                </p>
              </div>
            </div>
          </section>

          {/* Security Section */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">
              Security
            </h2>

            <div className="flex flex-col">
              <label
                htmlFor="password"
                className="text-sm font-medium text-gray-700">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                id="password"
                type="password"
                {...register("password")}
                placeholder="Create a strong password"
                className={inputStyles(errors.password)}
              />
              {password && (
                <div className="mt-2 space-y-1">
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div
                      className={`h-1.5 rounded-full transition-all duration-500 ${passwordStrength.color}`}
                      style={{
                        width: `${
                          (getPasswordStrength(password).score + 1) * 20
                        }%`,
                      }}></div>
                  </div>
                  <p className="text-xs">
                    Strength:{" "}
                    <span className={`font-bold ${passwordStrength.textColor}`}>
                      {passwordStrength.text}
                    </span>
                  </p>
                </div>
              )}
              {errors.password && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.password.message}
                </p>
              )}

              <div className="mt-3 p-3 bg-gray-50 rounded-md">
                <p className="text-xs font-semibold text-gray-600 mb-1">
                  Requirements:
                </p>
                <ul className="text-xs space-y-1 text-gray-500">
                  <li
                    className={
                      password.length >= 8
                        ? "text-green-600 flex items-center"
                        : "flex items-center"
                    }>
                    {password.length >= 8 && <span className="mr-1">✓</span>} At
                    least 8 characters
                  </li>
                  <li
                    className={
                      /[A-Z]/.test(password)
                        ? "text-green-600 flex items-center"
                        : "flex items-center"
                    }>
                    {/[A-Z]/.test(password) && <span className="mr-1">✓</span>}{" "}
                    One uppercase letter
                  </li>
                  <li
                    className={
                      /[0-9]/.test(password)
                        ? "text-green-600 flex items-center"
                        : "flex items-center"
                    }>
                    {/[0-9]/.test(password) && <span className="mr-1">✓</span>}{" "}
                    One number
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="confirmPassword"
                className="text-sm font-medium text-gray-700">
                Confirm Password <span className="text-red-500">*</span>
              </label>
              <input
                id="confirmPassword"
                type="password"
                {...register("confirmPassword")}
                placeholder="Re-enter your password"
                className={inputStyles(errors.confirmPassword)}
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
          </section>

          {/* Form Actions */}
          <div className="pt-6 border-t flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1">
              <div
                className={`text-sm font-medium ${
                  isValid && isDirty ? "text-green-600" : "text-gray-500"
                }`}>
                {isValid && isDirty
                  ? "✓ Form is ready to submit"
                  : "Please complete the form"}
              </div>
              <p className="text-xs text-gray-400">
                <span className="text-red-500">*</span> Required field
              </p>
            </div>

            <div className="flex space-x-3">
              <button
                type="button"
                onClick={() => reset()}
                disabled={isSubmitting}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50">
                Reset
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !isValid}
                className="flex justify-center items-center px-6 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                {isSubmitting ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-3 h-4 w-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </>
                ) : (
                  "Register Account"
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Form Data Preview */}
        <div className="mt-12 bg-gray-900 rounded-lg p-6 overflow-hidden">
          <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-4">
            Live JSON Preview
          </h3>
          <pre className="text-indigo-400 text-sm overflow-x-auto">
            {JSON.stringify(
              {
                name: watch("name") || null,
                email: watch("email") || null,
                phone: watch("phone") || null,
                age: watch("age"),
                isActive: watch("isActive"),
                password: watch("password") ? "********" : null,
              },
              null,
              2
            )}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default RegistrationForm;
