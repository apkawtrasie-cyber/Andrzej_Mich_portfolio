"use client";

import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  message: string;
  projectTypes: string[];
}

interface FormState {
  loading: boolean;
  success: boolean;
  error: string | null;
}

const empty: FormData = { name: "", email: "", message: "", projectTypes: [] };

export function useContactForm(errorText = "Błąd wysyłki.") {
  const [formData, setFormData] = useState<FormData>(empty);
  const [state, setState] = useState<FormState>({ loading: false, success: false, error: null });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const toggleType = (type: string) => {
    setFormData((prev) => ({
      ...prev,
      projectTypes: prev.projectTypes.includes(type)
        ? prev.projectTypes.filter((t) => t !== type)
        : [...prev.projectTypes, type],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState({ loading: true, success: false, error: null });

    try {
      const formId = process.env.NEXT_PUBLIC_FORMSPREE_ID;
      if (!formId) throw new Error(errorText);
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          project_type: formData.projectTypes.join(", "),
        }),
      });
      if (!res.ok) throw new Error(errorText);

      setState({ loading: false, success: true, error: null });
      setFormData(empty);
    } catch {
      setState({ loading: false, success: false, error: errorText });
    }
  };

  return { formData, state, handleChange, toggleType, handleSubmit };
}
