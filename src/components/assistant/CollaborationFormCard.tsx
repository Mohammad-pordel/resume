"use client";

import { useState } from "react";
import {
  BUDGET_OPTIONS,
  COLLABORATION_TYPE_OPTIONS,
  CONTACT_PREFERENCE_OPTIONS,
  TIMELINE_OPTIONS,
  getBudgetLabel,
  getCollaborationTypeLabel,
  getContactPreferenceLabel,
  getTimelineLabel,
  validateCollaborationForm,
  type CollaborationApiErrorResponse,
  type CollaborationApiSuccessResponse,
  type CollaborationFormData,
  type CollaborationSubmissionRecord,
  type ContactPreference,
} from "@/lib/collaboration";

type CollaborationFormCardProps = {
  initialSubmitted?: CollaborationSubmissionRecord;
  cancelled?: boolean;
  onSubmitted: (record: CollaborationSubmissionRecord) => void;
  onCancel?: () => void;
};

const INITIAL_FORM: CollaborationFormData = {
  fullName: "",
  contactPreference: "phone",
  contactValue: "",
  collaborationType: "website",
  timeline: "",
  budget: "",
  description: "",
};

export default function CollaborationFormCard({
  initialSubmitted,
  cancelled,
  onSubmitted,
  onCancel,
}: CollaborationFormCardProps) {
  const [form, setForm] = useState<CollaborationFormData>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof CollaborationFormData, string>>
  >({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedContactOption =
    CONTACT_PREFERENCE_OPTIONS.find((item) => item.id === form.contactPreference) ??
    CONTACT_PREFERENCE_OPTIONS[0];

  if (initialSubmitted) {
    return (
      <div className="mt-3 overflow-hidden rounded-2xl border border-[#34dbe6]/25 bg-[#0e1822]/90 sm:mt-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] bg-[#34dbe6]/[0.06] px-3.5 py-2.5 sm:px-4 sm:py-3">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-[#34dbe6]/20 text-[#34dbe6]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
            <span className="text-[13.5px] font-semibold text-[#eef4f7]">
              درخواست شما ثبت شد
            </span>
          </div>

          <span
            dir="ltr"
            className="rounded-full border border-[#34dbe6]/30 bg-[#0a1016]/70 px-2.5 py-0.5 font-mono text-[11.5px] font-medium text-[#8fcad6]"
          >
            {initialSubmitted.referenceCode}
          </span>
        </div>

        <dl className="grid grid-cols-1 gap-x-5 gap-y-2.5 p-3.5 text-[12.5px] sm:grid-cols-2 sm:gap-y-3 sm:p-4 sm:text-[13px]">
          <div>
            <dt className="text-[11.5px] text-[#7f95a2]">نام و نام خانوادگی</dt>
            <dd className="mt-0.5 font-medium text-[#e6eff3]">{initialSubmitted.fullName}</dd>
          </div>
          <div>
            <dt className="text-[11.5px] text-[#7f95a2]">
              راه ارتباطی ({getContactPreferenceLabel(initialSubmitted.contactPreference)})
            </dt>
            <dd dir="ltr" className="mt-0.5 text-right font-medium text-[#e6eff3]">
              {initialSubmitted.contactValue}
            </dd>
          </div>
          <div>
            <dt className="text-[11.5px] text-[#7f95a2]">موضوع</dt>
            <dd className="mt-0.5 font-medium text-[#e6eff3]">
              {getCollaborationTypeLabel(initialSubmitted.collaborationType)}
            </dd>
          </div>
          {(initialSubmitted.timeline || initialSubmitted.budget) && (
            <div>
              <dt className="text-[11.5px] text-[#7f95a2]">زمان / بودجه</dt>
              <dd className="mt-0.5 font-medium text-[#e6eff3]">
                {[
                  getTimelineLabel(initialSubmitted.timeline ?? ""),
                  getBudgetLabel(initialSubmitted.budget ?? ""),
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </dd>
            </div>
          )}
          <div className="sm:col-span-2">
            <dt className="text-[11.5px] text-[#7f95a2]">توضیحات</dt>
            <dd className="mt-0.5 whitespace-pre-wrap break-words leading-6 text-[#cfdce3]">
              {initialSubmitted.description}
            </dd>
          </div>
        </dl>
      </div>
    );
  }

  if (cancelled) {
    return (
      <div className="mt-3 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-2.5 text-[12.5px] text-[#8ea3af]">
        فرم درخواست بسته شد. هر زمان آماده بودی، کافی است پیام بدهی تا دوباره باز شود.
      </div>
    );
  }

  const updateField = <K extends keyof CollaborationFormData>(
    key: K,
    value: CollaborationFormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (submitError) setSubmitError(null);
  };

  const handleContactPrefChange = (pref: ContactPreference) => {
    updateField("contactPreference", pref);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const { valid, data, fieldErrors: localErrors } = validateCollaborationForm(form);
    if (!valid) {
      setFieldErrors(localErrors);
      setSubmitError("لطفاً موارد مشخص‌شده در فرم را تکمیل کنید.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    setFieldErrors({});

    try {
      const response = await fetch("/api/collaboration", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const payload = (await response.json()) as
        | CollaborationApiSuccessResponse
        | CollaborationApiErrorResponse;

      if (!response.ok || !payload.ok) {
        if (!payload.ok && payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setSubmitError(
          !payload.ok
            ? payload.error
            : "در ثبت فرم خطایی رخ داد. لطفاً دوباره تلاش کنید."
        );
        return;
      }

      onSubmitted({
        ...data,
        referenceCode: payload.referenceCode,
        submittedAt: payload.submittedAt,
      });
    } catch {
      setSubmitError(
        "ارتباط با سرور برقرار نشد. لطفاً اتصال اینترنت خود را بررسی کرده و دوباره تلاش کنید."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={(event) => void handleSubmit(event)}
      noValidate
      className="mt-3 overflow-hidden rounded-2xl border border-white/[0.11] bg-[#0e161f]/95 shadow-[0_18px_48px_-24px_rgba(0,0,0,0.85)] sm:mt-4"
    >
      {/* Card Header */}
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5 sm:px-5 sm:py-3">
        <div className="flex items-center gap-2 sm:gap-2.5">
          <span
            aria-hidden="true"
            className="flex h-2 w-2 rounded-full bg-[#34dbe6] shadow-[0_0_10px_rgba(52,219,230,0.75)]"
          />
          <h3 className="text-[12.5px] font-semibold text-[#eef4f7] sm:text-[13.5px]">
            فرم طرح ایده یا نیاز پروژه
          </h3>
        </div>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="rounded-md px-2 py-1 text-[11px] text-[#7f95a2] transition-colors hover:bg-white/[0.06] hover:text-[#dce7ec] disabled:opacity-40 sm:text-[11.5px]"
          >
            انصراف
          </button>
        )}
      </div>

      {/* Form Body */}
      <div className="space-y-3.5 p-3.5 sm:space-y-4 sm:p-5">
        {/* Full Name */}
        <div>
          <label
            htmlFor="collab-fullname"
            className="mb-1.5 block text-[12px] font-medium text-[#cbd9e1] sm:text-[12.5px]"
          >
            نام و نام خانوادگی <span className="text-[#34dbe6]">*</span>
          </label>
          <input
            id="collab-fullname"
            type="text"
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            disabled={isSubmitting}
            autoComplete="name"
            placeholder="مثلاً علی رضایی"
            className={`w-full rounded-xl border bg-[#0a1016]/85 px-3 py-2 text-[13px] text-[#eef4f7] placeholder:text-[#637986] transition-colors focus:outline-none disabled:opacity-60 sm:px-3.5 sm:py-2.5 sm:text-[13.5px] ${
              fieldErrors.fullName
                ? "border-amber-400/55 focus:border-amber-400"
                : "border-white/[0.1] focus:border-[#34dbe6]/55"
            }`}
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-[11.5px] text-amber-300/90">{fieldErrors.fullName}</p>
          )}
        </div>

        {/* Preferred Contact Channel + Contact Value */}
        <div className="space-y-2 sm:space-y-2.5">
          <span className="block text-[12px] font-medium text-[#cbd9e1] sm:text-[12.5px]">
            روش ترجیحی و اطلاعات تماس <span className="text-[#34dbe6]">*</span>
          </span>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="روش ترجیحی ارتباط">
            {CONTACT_PREFERENCE_OPTIONS.map((option) => {
              const active = form.contactPreference === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => handleContactPrefChange(option.id)}
                  className={`rounded-full border px-2.5 py-1 text-[11.5px] font-medium transition-all duration-150 sm:px-3 sm:text-[12px] ${
                    active
                      ? "border-[#34dbe6]/55 bg-[#34dbe6]/14 text-[#e9f8fa]"
                      : "border-white/[0.09] bg-white/[0.02] text-[#9eb3be] hover:border-white/20 hover:text-[#e6eff3]"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <input
            id="collab-contact-value"
            type={form.contactPreference === "email" ? "email" : "text"}
            dir={selectedContactOption.dir}
            value={form.contactValue}
            onChange={(e) => updateField("contactValue", e.target.value)}
            disabled={isSubmitting}
            placeholder={selectedContactOption.placeholder}
            aria-label={`اطلاعات تماس (${selectedContactOption.label})`}
            className={`w-full rounded-xl border bg-[#0a1016]/85 px-3 py-2 text-right text-[13px] text-[#eef4f7] placeholder:text-[#637986] transition-colors focus:outline-none disabled:opacity-60 sm:px-3.5 sm:py-2.5 sm:text-[13.5px] ${
              fieldErrors.contactValue
                ? "border-amber-400/55 focus:border-amber-400"
                : "border-white/[0.1] focus:border-[#34dbe6]/55"
            }`}
          />
          {fieldErrors.contactValue && (
            <p className="mt-1 text-[11.5px] text-amber-300/90">{fieldErrors.contactValue}</p>
          )}
        </div>

        {/* Collaboration Type */}
        <div>
          <span className="mb-2 block text-[12px] font-medium text-[#cbd9e1] sm:text-[12.5px]">
            موضوع درخواست <span className="text-[#34dbe6]">*</span>
          </span>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="موضوع درخواست">
            {COLLABORATION_TYPE_OPTIONS.map((option) => {
              const active = form.collaborationType === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => updateField("collaborationType", option.id)}
                  className={`rounded-full border px-2.5 py-1 text-[11.5px] font-medium transition-all duration-150 sm:px-3 sm:py-1.5 sm:text-[12px] ${
                    active
                      ? "border-[#34dbe6]/55 bg-[#34dbe6]/14 text-[#e9f8fa]"
                      : "border-white/[0.09] bg-white/[0.02] text-[#9eb3be] hover:border-white/20 hover:text-[#e6eff3]"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Timeline & Budget */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="collab-timeline"
              className="mb-1.5 block text-[12px] font-medium text-[#9eb3be]"
            >
              بازه زمانی (اختیاری)
            </label>
            <select
              id="collab-timeline"
              value={form.timeline ?? ""}
              onChange={(e) =>
                updateField(
                  "timeline",
                  e.target.value as CollaborationFormData["timeline"]
                )
              }
              disabled={isSubmitting}
              className="w-full rounded-xl border border-white/[0.1] bg-[#0a1016]/85 px-3 py-2.5 text-[13px] text-[#eef4f7] transition-colors focus:border-[#34dbe6]/55 focus:outline-none disabled:opacity-60"
            >
              <option value="" className="bg-[#0e161f] text-[#8ea3af]">
                انتخاب نشده
              </option>
              {TIMELINE_OPTIONS.map((option) => (
                <option
                  key={option.id}
                  value={option.id}
                  className="bg-[#0e161f] text-[#eef4f7]"
                >
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="collab-budget"
              className="mb-1.5 block text-[12px] font-medium text-[#9eb3be]"
            >
              محدوده بودجه (اختیاری)
            </label>
            <select
              id="collab-budget"
              value={form.budget ?? ""}
              onChange={(e) =>
                updateField(
                  "budget",
                  e.target.value as CollaborationFormData["budget"]
                )
              }
              disabled={isSubmitting}
              className="w-full rounded-xl border border-white/[0.1] bg-[#0a1016]/85 px-3 py-2.5 text-[13px] text-[#eef4f7] transition-colors focus:border-[#34dbe6]/55 focus:outline-none disabled:opacity-60"
            >
              <option value="" className="bg-[#0e161f] text-[#8ea3af]">
                انتخاب نشده
              </option>
              {BUDGET_OPTIONS.map((option) => (
                <option
                  key={option.id}
                  value={option.id}
                  className="bg-[#0e161f] text-[#eef4f7]"
                >
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="collab-description"
            className="mb-1.5 block text-[12px] font-medium text-[#cbd9e1] sm:text-[12.5px]"
          >
            توضیح کوتاه درباره ایده یا نیاز شما <span className="text-[#34dbe6]">*</span>
          </label>
          <textarea
            id="collab-description"
            rows={3}
            maxLength={1500}
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            disabled={isSubmitting}
            placeholder="مثلاً ایده‌ای برای یک سرویس آنلاین دارم و می‌خواهم امکان‌سنجی و راهکار فنی آن را بررسی کنم، یا برای کسب‌وکارم به یک وب‌سایت / پنل اختصاصی نیاز دارم..."
            className={`w-full resize-none rounded-xl border bg-[#0a1016]/85 px-3 py-2 text-[13px] leading-6 text-[#eef4f7] placeholder:text-[#637986] transition-colors focus:outline-none disabled:opacity-60 sm:px-3.5 sm:py-2.5 sm:text-[13.5px] ${
              fieldErrors.description
                ? "border-amber-400/55 focus:border-amber-400"
                : "border-white/[0.1] focus:border-[#34dbe6]/55"
            }`}
          />
          {fieldErrors.description && (
            <p className="mt-1 text-[11.5px] text-amber-300/90">{fieldErrors.description}</p>
          )}
        </div>

        {submitError && (
          <div
            role="alert"
            className="rounded-xl border border-amber-400/25 bg-amber-500/[0.08] px-3.5 py-2.5 text-[12.5px] text-amber-100"
          >
            {submitError}
          </div>
        )}

        {/* Submit Button */}
        <div className="flex flex-col-reverse items-stretch gap-2.5 pt-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <p className="text-center text-[11px] leading-5 text-[#78909d] sm:text-right sm:text-[11.5px]">
            اطلاعات شما فقط برای بررسی و هماهنگی همین درخواست استفاده می‌شود.
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-9.5 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#e6eff3] px-5 text-[12.5px] font-semibold text-[#0a1016] shadow-[0_0_20px_rgba(52,219,230,0.18)] transition-all duration-200 hover:bg-white hover:shadow-[0_0_26px_rgba(52,219,230,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34dbe6]/70 disabled:cursor-not-allowed disabled:opacity-60 sm:h-10 sm:w-auto sm:text-[13px]"
          >
            {isSubmitting ? (
              <>
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#0a1016]/25 border-t-[#0a1016]" />
                <span>در حال ثبت...</span>
              </>
            ) : (
              <>
                <span>ثبت درخواست</span>
                <svg
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12.5 8h-9" />
                  <path d="M7.5 4 3.5 8l4 4" />
                </svg>
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
