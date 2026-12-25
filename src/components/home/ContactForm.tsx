"use client";

import { useState, type FormEvent } from "react";
import { DEFAULT_SITE_CONTENT } from "@/lib/default-content";

interface FormState {
  fullName: string;
  phone: string;
  interest: string;
  note: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
}

interface ContactFormProps {
  zaloHref: string;
  hotlineDisplay: string;
  title?: string;
  description?: string;
  interestOptions?: readonly string[];
}

interface LeadsApiResponse {
  message?: string;
  error?: string;
  fieldErrors?: {
    full_name?: string;
    phone?: string;
    interest?: string;
    note?: string;
    source?: string;
  };
  data?: {
    full_name?: string;
    phone?: string;
    interest?: string;
    note?: string | null;
  };
}

export default function ContactForm({
  zaloHref,
  hotlineDisplay,
  title = DEFAULT_SITE_CONTENT.contact.formTitle,
  description = DEFAULT_SITE_CONTENT.contact.formDescription,
  interestOptions = DEFAULT_SITE_CONTENT.contact.interestOptions,
}: ContactFormProps) {
  const safeOptions =
    interestOptions.length > 0
      ? interestOptions
      : DEFAULT_SITE_CONTENT.contact.interestOptions;

  const [formState, setFormState] = useState<FormState>({
    fullName: "",
    phone: "",
    interest: safeOptions[0],
    note: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  const selectedInterest = safeOptions.includes(formState.interest)
    ? formState.interest
    : safeOptions[0];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const trimmedName = formState.fullName.trim();
    const trimmedPhone = formState.phone.trim();
    const trimmedNote = formState.note.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, "");
    const nextErrors: FormErrors = {};

    if (!trimmedName) {
      nextErrors.fullName = "Vui lòng nhập họ và tên.";
    }

    if (!trimmedPhone) {
      nextErrors.phone = "Vui lòng nhập số điện thoại hoặc Zalo.";
    } else if (digitsOnly.length < 9 || digitsOnly.length > 15) {
      nextErrors.phone =
        "Số điện thoại chưa hợp lệ (vui lòng nhập tối thiểu 9 chữ số).";
    }

    if (nextErrors.fullName || nextErrors.phone) {
      setErrors(nextErrors);
      setSubmitError(null);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          full_name: trimmedName,
          phone: trimmedPhone,
          interest: selectedInterest,
          note: trimmedNote || null,
          source: "ezwash_home",
        }),
      });

      const payload: LeadsApiResponse | null = await response
        .json()
        .catch(() => null);

      if (!response.ok) {
        if (payload?.fieldErrors) {
          setErrors({
            fullName: payload.fieldErrors.full_name,
            phone: payload.fieldErrors.phone,
          });
        }
        setSubmitError(
          payload?.error ??
            "Không thể gửi yêu cầu tư vấn lúc này. Vui lòng thử lại sau."
        );
        return;
      }

      setSubmittedData({
        fullName: payload?.data?.full_name ?? trimmedName,
        phone: payload?.data?.phone ?? trimmedPhone,
        interest: payload?.data?.interest ?? selectedInterest,
        note: payload?.data?.note ?? trimmedNote,
      });
    } catch {
      setSubmitError(
        "Không thể kết nối đến máy chủ. Vui lòng kiểm tra đường truyền và thử lại."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleReset() {
    setFormState({
      fullName: "",
      phone: "",
      interest: safeOptions[0],
      note: "",
    });
    setErrors({});
    setSubmitError(null);
    setIsSubmitting(false);
    setSubmittedData(null);
  }

  if (submittedData) {
    return (
      <div className="rounded-3xl border border-white/80 bg-white/92 p-6 text-ez-navy shadow-[0_20px_50px_rgba(0,18,48,0.32)] backdrop-blur-xl sm:p-8">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-ez-ice text-ez-primary-dark">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="h-6 w-6"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>

        <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-ez-navy">
          Đã ghi nhận yêu cầu tư vấn
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          Cảm ơn{" "}
          <span className="font-semibold text-ez-navy">
            {submittedData.fullName}
          </span>
          . EZ Wash đã tiếp nhận thông tin quan tâm và sẽ liên hệ lại sớm nhất.
          Để được trao đổi ngay, anh/chị có thể nhắn Zalo hoặc gọi hotline.
        </p>

        <dl className="mt-6 space-y-2.5 rounded-2xl border border-border-subtle bg-surface-muted p-4 text-sm">
          <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
            <dt className="text-text-secondary">Họ và tên:</dt>
            <dd className="font-semibold text-ez-navy">
              {submittedData.fullName}
            </dd>
          </div>
          <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
            <dt className="text-text-secondary">SĐT / Zalo:</dt>
            <dd className="font-semibold text-ez-navy">{submittedData.phone}</dd>
          </div>
          <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
            <dt className="text-text-secondary">Mảng quan tâm:</dt>
            <dd className="font-semibold text-ez-navy">
              {submittedData.interest}
            </dd>
          </div>
          {submittedData.note ? (
            <div className="flex flex-col gap-0.5 border-t border-border-subtle pt-2.5">
              <dt className="text-text-secondary">Ghi chú khu vực &amp; quy mô:</dt>
              <dd className="font-medium text-ez-navy">{submittedData.note}</dd>
            </div>
          ) : null}
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={zaloHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ez-primary px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-ez-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
          >
            <span>Nhắn Zalo {hotlineDisplay}</span>
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-11 items-center justify-center rounded-full border border-border-subtle bg-white px-5 text-sm font-semibold text-ez-navy transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
          >
            Gửi yêu cầu khác
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-white/80 bg-white/92 p-6 text-ez-navy shadow-[0_20px_50px_rgba(0,18,48,0.32)] backdrop-blur-xl sm:p-8"
    >
      <h3 className="text-xl font-extrabold tracking-tight text-ez-navy sm:text-2xl">
        {title}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
        {description}
      </p>

      <div className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-full-name"
              className="block text-sm font-semibold text-ez-navy"
            >
              Họ và tên <span className="text-red-600">*</span>
            </label>
            <input
              id="contact-full-name"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              disabled={isSubmitting}
              value={formState.fullName}
              onChange={(event) => {
                const value = event.target.value;
                setFormState((prev) => ({ ...prev, fullName: value }));
                if (errors.fullName) {
                  setErrors((prev) => ({ ...prev, fullName: undefined }));
                }
                if (submitError) {
                  setSubmitError(null);
                }
              }}
              placeholder="Ví dụ: Nguyễn Minh Anh"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={
                errors.fullName ? "contact-full-name-error" : undefined
              }
              className={`mt-1.5 block h-11 w-full rounded-xl border bg-surface-muted/50 px-3.5 text-sm text-ez-navy placeholder:text-text-secondary/75 transition-colors focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-ez-primary disabled:cursor-not-allowed disabled:opacity-70 ${
                errors.fullName ? "border-red-500" : "border-border-subtle"
              }`}
            />
            {errors.fullName ? (
              <p
                id="contact-full-name-error"
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="block text-sm font-semibold text-ez-navy"
            >
              SĐT/Zalo <span className="text-red-600">*</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              disabled={isSubmitting}
              value={formState.phone}
              onChange={(event) => {
                const value = event.target.value;
                setFormState((prev) => ({ ...prev, phone: value }));
                if (errors.phone) {
                  setErrors((prev) => ({ ...prev, phone: undefined }));
                }
                if (submitError) {
                  setSubmitError(null);
                }
              }}
              placeholder="Nhập số điện thoại hoặc Zalo"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "contact-phone-error" : undefined}
              className={`mt-1.5 block h-11 w-full rounded-xl border bg-surface-muted/50 px-3.5 text-sm text-ez-navy placeholder:text-text-secondary/75 transition-colors focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-ez-primary disabled:cursor-not-allowed disabled:opacity-70 ${
                errors.phone ? "border-red-500" : "border-border-subtle"
              }`}
            />
            {errors.phone ? (
              <p
                id="contact-phone-error"
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {errors.phone}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-interest"
            className="block text-sm font-semibold text-ez-navy"
          >
            Mảng quan tâm
          </label>
          <select
            id="contact-interest"
            name="interest"
            disabled={isSubmitting}
            value={selectedInterest}
            onChange={(event) => {
              setFormState((prev) => ({
                ...prev,
                interest: event.target.value,
              }));
              if (submitError) {
                setSubmitError(null);
              }
            }}
            className="mt-1.5 block h-11 w-full rounded-xl border border-border-subtle bg-surface-muted/50 px-3.5 text-sm text-ez-navy transition-colors focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-ez-primary disabled:cursor-not-allowed disabled:opacity-70"
          >
            {safeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-note"
            className="block text-sm font-semibold text-ez-navy"
          >
            Ghi chú khu vực &amp; quy mô
          </label>
          <textarea
            id="contact-note"
            name="note"
            rows={4}
            disabled={isSubmitting}
            value={formState.note}
            onChange={(event) => {
              setFormState((prev) => ({ ...prev, note: event.target.value }));
              if (submitError) {
                setSubmitError(null);
              }
            }}
            placeholder="Ví dụ: Khu vực Quận 7, TP.HCM; dự kiến mặt bằng khoảng 80–120m², quan tâm mô hình tự phục vụ hoặc nguồn nước rửa..."
            className="mt-1.5 block w-full resize-none rounded-xl border border-border-subtle bg-surface-muted/50 px-3.5 py-2.5 text-sm leading-relaxed text-ez-navy placeholder:text-text-secondary/75 transition-colors focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-ez-primary disabled:cursor-not-allowed disabled:opacity-70"
          />
        </div>
      </div>

      {submitError ? (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          {submitError}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ez-primary px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-ez-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="h-4 w-4 animate-spin"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth={3}
                className="opacity-25"
              />
              <path
                fill="currentColor"
                d="M4 12a8 8 0 0 1 8-8v3a5 5 0 0 0-5 5H4Z"
                className="opacity-90"
              />
            </svg>
            <span>Đang gửi yêu cầu...</span>
          </>
        ) : (
          <>
            <span>Gửi yêu cầu tư vấn</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-4 w-4"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </>
        )}
      </button>

      <p className="mt-3 text-center text-xs text-text-secondary">
        Hoặc liên hệ nhanh qua Zalo/Hotline{" "}
        <a
          href={zaloHref}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-ez-primary-dark hover:underline"
        >
          {hotlineDisplay}
        </a>
        .
      </p>
    </form>
  );
}
