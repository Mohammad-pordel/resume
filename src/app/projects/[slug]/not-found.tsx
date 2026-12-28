import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";

export default function ProjectNotFound() {
  return (
    <div dir="rtl" className="min-h-screen bg-[#0a1016] text-[#eef4f7]">
      <SiteHeader />
      <main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 py-32 text-center">
        <span className="rounded-full border border-[#34dbe6]/30 bg-[#34dbe6]/[0.08] px-3.5 py-1 text-xs font-medium text-[#8fcad6]">
          ۴۰۴
        </span>
        <h1 className="mt-5 text-2xl font-bold text-[#eef4f7] sm:text-3xl">
          این پروژه پیدا نشد
        </h1>
        <p className="mt-3 text-sm leading-8 text-[#9eb3be]">
          ممکن است آدرس پروژه تغییر کرده باشد یا این مورد در فهرست پروژه‌ها وجود نداشته باشد.
        </p>
        <Link
          href="/projects"
          className="mt-7 inline-flex h-11 items-center justify-center rounded-full bg-[#e6eff3] px-7 text-[13.5px] font-semibold text-[#0a1016] transition-colors hover:bg-white"
        >
          بازگشت به صفحه پروژه‌ها
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
