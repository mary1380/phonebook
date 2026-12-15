"use client";

import { useState, useEffect } from "react";
import Toast from "./Toast";
import { useRouter } from "next/navigation";

const emptyContact = {
  firstName: "",
  lastName: "",
  phoneNumber: "",
  alternativePhone: "",
  email: "",
  address: "",
  description: "",
};

const styles = {
  label: "block font-bold mb-1 text-sm",
  input: "w-full rounded border border-gray-300 px-3 py-2 text-sm",
};

export default function ContactForm({
  action,
  submitLabel,
  initialValues = emptyContact,
  resetOnSuccess,
}) {
  const [data, setData] = useState(initialValues);
  const [result, setResult] = useState(null);
  const router = useRouter();

  useEffect(() => {
    if (!result?.success) return;

    const timer = setTimeout(() => {
      router.push("/contacts");
    }, 4000);

    return () => clearTimeout(timer);
  }, [result, router]);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await action(data);
    setResult(response);

    if (response.success && resetOnSuccess) {
      setData(emptyContact);
    }
  };

  const clearForm = () => {
    setData(emptyContact);
    setResult(null);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-md bg-white px-6 py-4 ">
      <div className="fixed left-5 top-5 z-50 flex flex-col gap-3">
        {result?.errors?.map((error) => (
          <Toast key={error} type="error" message={error} />
        ))}

        {result?.success && <Toast type="success" message={result.message} />}
      </div>

      <div className="flex gap-3 mt-2 mb-5">
        <div className="grow">
          <label htmlFor="firstName" className={styles.label}>
            {"نام *"}
          </label>
          <input
            id="firstName"
            name="firstName"
            value={data["firstName"] ?? ""}
            onChange={handleChange}
            className={`${styles.input} ${
              result?.invalidFields?.includes("firstName")
                ? "outline-2 outline-red-500"
                : ""
            }`}
          />
        </div>
        <div className="grow">
          <label htmlFor="lastName" className={styles.label}>
            {"نام خانوادگی"}
          </label>
          <input
            id="lastName"
            name="lastName"
            value={data["lastName"] ?? ""}
            onChange={handleChange}
            className={`${styles.input} ${
              result?.invalidFields?.includes("lastName")
                ? "outline-2 outline-red-500"
                : ""
            }`}
          />
        </div>
      </div>

      <div className="flex gap-3 mb-5">
        <div className="grow">
          <label htmlFor="phoneNumber" className={styles.label}>
            {"شماره تلفن *"}
          </label>
          <input
            id="phoneNumber"
            name="phoneNumber"
            value={data["phoneNumber"] ?? ""}
            onChange={handleChange}
            className={`${styles.input} ${
              result?.invalidFields?.includes("phoneNumber")
                ? "outline-2 outline-red-500"
                : ""
            }`}
          />
        </div>
        <div className="grow">
          <label htmlFor="alternativePhone" className={styles.label}>
            {"شماره تلفن دوم"}
          </label>
          <input
            id="alternativePhone"
            name="alternativePhone"
            value={data["alternativePhone"] ?? ""}
            onChange={handleChange}
            className={`${styles.input} ${
              result?.invalidFields?.includes("alternativePhone")
                ? "outline-2 outline-red-500"
                : ""
            }`}
          />
        </div>
      </div>

      <div className="flex gap-3 mb-5">
        <div className="grow">
          <label htmlFor="email" className={styles.label}>
            {"ایمیل"}
          </label>
          <input
            id="email"
            name="email"
            value={data["email"] ?? ""}
            onChange={handleChange}
            className={`${styles.input} ${
              result?.invalidFields?.includes("email")
                ? "outline-2 outline-red-500"
                : ""
            }`}
          />
        </div>
      </div>

      <div className="flex gap-3 mb-5">
        <div className="grow">
          <label htmlFor="address" className={styles.label}>
            {"آدرس"}
          </label>
          <input
            id="address"
            name="address"
            value={data["address"] ?? ""}
            onChange={handleChange}
            className={`${styles.input} ${
              result?.invalidFields?.includes("address")
                ? "outline-2 outline-red-500"
                : ""
            }`}
          />
        </div>
      </div>

      <div className="flex gap-3 mb-7">
        <div className="grow">
          <label htmlFor="description" className={styles.label}>
            {"توضیحات"}
          </label>
          <input
            id="description"
            name="description"
            value={data["description"] ?? ""}
            onChange={handleChange}
            className={`${styles.input} ${
              result?.invalidFields?.includes("description")
                ? "outline-2 outline-red-500"
                : ""
            }`}
          />
        </div>
      </div>

      <div className="mt-4 flex gap-3">
        <button
          type="submit"
          className="rounded-md bg-blue-600 px-3 py-2 font-semibold text-white hover:bg-blue-500 text-sm cursor-pointer transition duration-300 ease-in-out"
        >
          {submitLabel}
        </button>

        <button
          type="button"
          onClick={clearForm}
          className="rounded-md border border-gray-400 bg-white px-3 py-2 font-semibold hover:bg-gray-100 text-sm cursor-pointer transition duration-300 ease-in-out"
        >
          پاک کردن فرم
        </button>
      </div>
    </form>
  );
}
