import type { ProjectGalleryVariant } from "@/data/projects";

function MockBrowserFrame({
  label,
  badge,
  children,
}: {
  label: string;
  badge?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-[linear-gradient(155deg,#0d1924_0%,#09121b_55%,#060c12_100%)] shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9)]">
      {/* Mini app chrome */}
      <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/12" />
          <span className="h-2 w-2 rounded-full bg-[#34dbe6]/65" />
        </div>
        <span className="truncate text-[10.5px] font-medium text-[#8ea3af]">{label}</span>
        {badge ? (
          <span className="rounded-full border border-[#34dbe6]/30 bg-[#34dbe6]/10 px-2 py-0.5 text-[9.5px] font-medium text-[#8fcad6]">
            {badge}
          </span>
        ) : (
          <span className="h-2 w-6 rounded-full bg-white/[0.08]" aria-hidden="true" />
        )}
      </div>

      {/* Body */}
      <div className="relative p-4 sm:p-5">{children}</div>
    </div>
  );
}

function MiniLineChart({ accent = "#34dbe6" }: { accent?: string }) {
  return (
    <svg viewBox="0 0 280 86" className="h-20 w-full" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 70 H280 M0 42 H280 M0 14 H280" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 4" />
      <path
        d="M4 66 C 42 58, 62 34, 96 40 C 132 46, 154 18, 192 26 C 228 34, 248 16, 276 12 L276 82 L4 82 Z"
        fill="url(#chartFill)"
      />
      <path
        d="M4 66 C 42 58, 62 34, 96 40 C 132 46, 154 18, 192 26 C 228 34, 248 16, 276 12"
        stroke={accent}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="192" cy="26" r="4" fill="#eef4f7" stroke={accent} strokeWidth="2" />
      <circle cx="276" cy="12" r="3.5" fill={accent} />
    </svg>
  );
}

export default function ProjectGalleryMockup({ variant }: { variant: ProjectGalleryVariant }) {
  switch (variant) {
    case "store-checkout":
      return (
        <MockBrowserFrame label="تسویه‌حساب دیجی‌آرا" badge="گام ۲ از ۳">
          <div className="grid grid-cols-5 gap-3">
            <div className="col-span-3 space-y-2.5">
              {["آدرس تحویل و زمان ارسال", "کد تخفیف و اعتبار کیف پول", "انتخاب درگاه پرداخت"].map((item, i) => (
                <div
                  key={item}
                  className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-[11px] ${
                    i === 1
                      ? "border-[#34dbe6]/45 bg-[#34dbe6]/[0.08] text-[#eef4f7]"
                      : "border-white/[0.08] bg-white/[0.025] text-[#9eb3be]"
                  }`}
                >
                  <span>{item}</span>
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      i === 0 ? "bg-[#34dbe6]" : i === 1 ? "ring-2 ring-[#34dbe6]/60" : "bg-white/15"
                    }`}
                  />
                </div>
              ))}
            </div>
            <div className="col-span-2 flex flex-col justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
              <div className="space-y-2 text-[10.5px]">
                <div className="flex justify-between text-[#8ea3af]">
                  <span>جمع سبد</span>
                  <span className="text-[#eef4f7]">۲,۸۵۰,۰۰۰</span>
                </div>
                <div className="flex justify-between text-[#8ea3af]">
                  <span>ارسال</span>
                  <span className="text-[#34dbe6]">رایگان</span>
                </div>
              </div>
              <div className="mt-4 h-8 rounded-lg bg-[#e6eff3] text-center text-[10.5px] font-semibold leading-8 text-[#0a1016]">
                تکمیل پرداخت
              </div>
            </div>
          </div>
        </MockBrowserFrame>
      );

    case "store-admin":
      return (
        <MockBrowserFrame label="مدیریت سفارش‌ها" badge="زنده">
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: "سفارش امروز", value: "۴۸" },
              { label: "در حال ارسال", value: "۱۹" },
              { label: "هشدار موجودی", value: "۳" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-2.5">
                <div className="text-[9.5px] text-[#8ea3af]">{s.label}</div>
                <div className="mt-1 text-base font-bold text-[#eef4f7]">{s.value}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 space-y-2">
            {[
              { id: "۱۲۰۴", status: "ارسال شده", active: true },
              { id: "۱۲۰۳", status: "در حال بسته‌بندی", active: false },
              { id: "۱۲۰۲", status: "تحویل شده", active: true },
            ].map((row) => (
              <div
                key={row.id}
                className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-[10.5px]"
              >
                <span className="font-mono text-[#c5d7e0]">#{row.id}</span>
                <span className="h-1.5 w-20 rounded-full bg-white/[0.08]" />
                <span
                  className={`rounded-full px-2 py-0.5 text-[9.5px] ${
                    row.active
                      ? "bg-[#34dbe6]/12 text-[#8fcad6]"
                      : "bg-white/[0.06] text-[#9eb3be]"
                  }`}
                >
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </MockBrowserFrame>
      );

    case "store-mobile":
      return (
        <MockBrowserFrame label="نمای موبایل فروشگاه" badge="واکنش‌گرا">
          <div className="mx-auto flex max-w-[230px] flex-col gap-2.5 rounded-2xl border border-white/[0.12] bg-[#071018] p-3">
            <div className="flex items-center justify-between">
              <span className="h-2 w-14 rounded-full bg-white/70" />
              <span className="rounded-full bg-[#34dbe6]/15 px-2 py-0.5 text-[9px] text-[#34dbe6]">سبد (۲)</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[0, 1].map((idx) => (
                <div key={idx} className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-2">
                  <div className="h-14 rounded-lg bg-gradient-to-br from-[#143544] to-[#0a1822]" />
                  <div className="mt-2 h-1.5 w-12 rounded-full bg-white/60" />
                  <div className="mt-1 h-1.5 w-8 rounded-full bg-[#34dbe6]/60" />
                </div>
              ))}
            </div>
            <div className="mt-1 flex h-8 items-center justify-center rounded-xl bg-[#34dbe6]/90 text-[10px] font-bold text-[#071018]">
              مشاهده سبد خرید
            </div>
          </div>
        </MockBrowserFrame>
      );

    case "map-layers":
      return (
        <MockBrowserFrame label="لایه‌های جغرافیایی" badge="۴ لایه فعال">
          <div className="grid grid-cols-5 gap-3">
            <div className="col-span-2 space-y-2">
              {[
                { name: "تراکم نقاط", on: true },
                { name: "مسیرهای اصلی", on: true },
                { name: "مراکز خدماتی", on: false },
              ].map((layer) => (
                <div
                  key={layer.name}
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.025] px-2.5 py-2 text-[10.5px]"
                >
                  <span className={layer.on ? "text-[#eef4f7]" : "text-[#8ea3af]"}>{layer.name}</span>
                  <span className={`h-2.5 w-5 rounded-full p-0.5 ${layer.on ? "bg-[#34dbe6]/40" : "bg-white/10"}`}>
                    <span
                      className={`block h-1.5 w-1.5 rounded-full transition-transform ${
                        layer.on ? "bg-[#34dbe6]" : "bg-white/40 -translate-x-2"
                      }`}
                    />
                  </span>
                </div>
              ))}
            </div>
            <div className="relative col-span-3 h-32 overflow-hidden rounded-xl border border-white/[0.08] bg-[#071421]">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(143,202,214,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(143,202,214,0.08)_1px,transparent_1px)] bg-[size:22px_22px]" />
              <div className="absolute left-1/3 top-1/2 h-14 w-14 -translate-y-1/2 rounded-full bg-[#34dbe6]/20 blur-md" />
              <span className="absolute left-[38%] top-[46%] h-3 w-3 rounded-full bg-[#34dbe6] shadow-[0_0_14px_#34dbe6]" />
              <span className="absolute left-[66%] top-[32%] h-2 w-2 rounded-full bg-[#eef4f7]" />
              <span className="absolute left-[22%] top-[70%] h-2 w-2 rounded-full bg-[#8fcad6]" />
            </div>
          </div>
        </MockBrowserFrame>
      );

    case "map-analytics":
      return (
        <MockBrowserFrame label="تحلیل محدوده دید" badge="مقایسه زنده">
          <MiniLineChart accent="#38bdf8" />
          <div className="mt-2 grid grid-cols-3 gap-2">
            {[
              { label: "نقاط محدوده", val: "۱,۲۸۰" },
              { label: "میانگین فاصله", val: "۱.۴ km" },
              { label: "پوشش فعال", val: "۸۶٪" },
            ].map((k) => (
              <div key={k.label} className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-2.5 py-2">
                <div className="text-[9.5px] text-[#8ea3af]">{k.label}</div>
                <div className="mt-0.5 text-xs font-bold text-[#eef4f7]">{k.val}</div>
              </div>
            ))}
          </div>
        </MockBrowserFrame>
      );

    case "map-routes":
      return (
        <MockBrowserFrame label="مقایسه مسیرها" badge="بهینه‌ترین">
          <div className="space-y-2.5">
            {[
              { name: "مسیر پیشنهادی الف", meta: "۱۸ دقیقه • ۶.۲ کیلومتر", active: true },
              { name: "مسیر جایگزین ب", meta: "۲۳ دقیقه • ۷.۱ کیلومتر", active: false },
              { name: "مسیر کم‌ترافیک ج", meta: "۲۶ دقیقه • ۸.۰ کیلومتر", active: false },
            ].map((route) => (
              <div
                key={route.name}
                className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 ${
                  route.active
                    ? "border-[#34dbe6]/45 bg-[#34dbe6]/[0.08]"
                    : "border-white/[0.07] bg-white/[0.02]"
                }`}
              >
                <div>
                  <div className="text-[11px] font-semibold text-[#eef4f7]">{route.name}</div>
                  <div className="mt-0.5 text-[10px] text-[#8ea3af]">{route.meta}</div>
                </div>
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    route.active ? "bg-[#34dbe6] shadow-[0_0_10px_#34dbe6]" : "bg-white/20"
                  }`}
                />
              </div>
            ))}
          </div>
        </MockBrowserFrame>
      );

    case "booking-calendar":
      return (
        <MockBrowserFrame label="تقویم هوشمند نوبت‌دهی" badge="آبان ۱۴۰۴">
          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: 14 }, (_, i) => {
              const selected = i === 9;
              const open = [2, 3, 6, 8, 9, 10, 13].includes(i);
              return (
                <div
                  key={i}
                  className={`grid h-8 place-items-center rounded-lg border text-[10px] ${
                    selected
                      ? "border-[#34dbe6] bg-[#34dbe6]/25 font-bold text-white shadow-[0_0_12px_rgba(52,219,230,0.3)]"
                      : open
                        ? "border-white/[0.1] bg-white/[0.04] text-[#c5d7e0]"
                        : "border-white/[0.03] bg-white/[0.015] text-white/25"
                  }`}
                >
                  {i + 1}
                </div>
              );
            })}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {["۱۰:۳۰", "۱۴:۰۰", "۱۶:۴۵"].map((slot, i) => (
              <div
                key={slot}
                className={`rounded-lg border py-1.5 text-center text-[10.5px] font-medium ${
                  i === 1
                    ? "border-[#34dbe6]/55 bg-[#34dbe6]/18 text-[#eef4f7]"
                    : "border-white/[0.08] bg-white/[0.025] text-[#9eb3be]"
                }`}
              >
                {slot}
              </div>
            ))}
          </div>
        </MockBrowserFrame>
      );

    case "booking-profile":
      return (
        <MockBrowserFrame label="پروفایل ارائه‌دهنده" badge="تأییدشده">
          <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#34dbe6]/40 bg-[#34dbe6]/12 text-xs font-bold text-[#8fcad6]">
              ن‌ی
            </div>
            <div className="min-w-0 flex-1">
              <div className="h-2.5 w-28 rounded-full bg-white/80" />
              <div className="mt-2 h-1.5 w-20 rounded-full bg-[#8fcad6]/55" />
            </div>
            <span className="rounded-full bg-[#34dbe6]/15 px-2.5 py-1 text-[10px] font-semibold text-[#34dbe6]">
              ۴.۹ ★
            </span>
          </div>
          <div className="mt-3 space-y-2">
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5">
              <div className="h-1.5 w-36 rounded-full bg-white/45" />
              <div className="mt-1.5 h-1.5 w-24 rounded-full bg-white/20" />
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5">
              <div className="h-1.5 w-40 rounded-full bg-white/40" />
              <div className="mt-1.5 h-1.5 w-28 rounded-full bg-white/20" />
            </div>
          </div>
        </MockBrowserFrame>
      );

    case "booking-ai":
      return (
        <MockBrowserFrame label="دستیار پیشنهاد نوبت" badge="هوش مصنوعی">
          <div className="space-y-2.5">
            <div className="mr-auto max-w-[82%] rounded-2xl rounded-tl-sm border border-white/[0.1] bg-white/[0.05] px-3 py-2 text-[10.5px] text-[#dce8ee]">
              نزدیک‌ترین نوبت عصر برای این هفته کی آزاد است؟
            </div>
            <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm border border-[#34dbe6]/35 bg-[#34dbe6]/[0.09] px-3 py-2.5 text-[10.5px] text-[#eef4f7]">
              پیشنهاد اول: سه‌شنبه ساعت ۱۷:۳۰ — بازه آزاد تأییدشده.
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#070f17] px-3 py-2 text-[10px] text-[#8ea3af]">
              <span>درخواست زمان دلخواه...</span>
              <span className="h-2 w-2 rounded-full bg-[#34dbe6]" />
            </div>
          </div>
        </MockBrowserFrame>
      );

    case "dashboard-revenue":
      return (
        <MockBrowserFrame label="روند درآمد و نرخ تبدیل" badge="+۲۴٪ رشد">
          <MiniLineChart accent="#34dbe6" />
          <div className="mt-2 grid grid-cols-3 gap-2">
            {["فروش مستقیم", "کمپین‌ها", "ارجاع کاربران"].map((src, i) => (
              <div key={src} className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-2">
                <div className="text-[9.5px] text-[#8ea3af]">{src}</div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
                  <div
                    className="h-full rounded-full bg-[#34dbe6]"
                    style={{ width: i === 0 ? "78%" : i === 1 ? "54%" : "36%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </MockBrowserFrame>
      );

    case "dashboard-users":
      return (
        <MockBrowserFrame label="مدیریت نقش‌ها و دسترسی" badge="۴ نقش">
          <div className="space-y-2">
            {[
              { name: "مدیر سیستم", count: "۲ عضو", tone: "bg-[#34dbe6]/15 text-[#34dbe6]" },
              { name: "تحلیل‌گر داده", count: "۵ عضو", tone: "bg-sky-400/15 text-sky-300" },
              { name: "پشتیبان فروش", count: "۹ عضو", tone: "bg-white/[0.08] text-[#c5d7e0]" },
            ].map((role) => (
              <div
                key={role.name}
                className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2.5 text-[11px]"
              >
                <span className="font-medium text-[#eef4f7]">{role.name}</span>
                <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${role.tone}`}>
                  {role.count}
                </span>
              </div>
            ))}
          </div>
        </MockBrowserFrame>
      );

    case "dashboard-reports":
      return (
        <MockBrowserFrame label="گزارش‌ساز دوره‌ای" badge="خروجی CSV">
          <div className="flex items-end justify-between gap-2 px-1 pt-3 pb-2">
            {[38, 62, 48, 84, 68, 92, 74].map((h, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                <div
                  className={`w-full rounded-t-md ${
                    i === 5
                      ? "bg-gradient-to-t from-[#34dbe6]/45 to-[#34dbe6]"
                      : "bg-white/[0.12]"
                  }`}
                  style={{ height: `${h}px` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-3 py-2 text-[10.5px] text-[#9eb3be]">
            <span>بازه: ۳۰ روز گذشته</span>
            <span className="text-[#34dbe6]">دانلود گزارش</span>
          </div>
        </MockBrowserFrame>
      );

    case "saas-kanban":
      return (
        <MockBrowserFrame label="بورد کانبان تیم" badge="اسپرینت ۱۴">
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { title: "در صف", cards: 2, active: false },
              { title: "در حال انجام", cards: 2, active: true },
              { title: "انجام شده", cards: 2, active: false },
            ].map((col) => (
              <div
                key={col.title}
                className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-2"
              >
                <div className="mb-2 flex items-center justify-between text-[10px] font-medium text-[#b9ccd5]">
                  <span>{col.title}</span>
                  <span className={`h-1.5 w-1.5 rounded-full ${col.active ? "bg-[#34dbe6]" : "bg-white/25"}`} />
                </div>
                <div className="space-y-1.5">
                  {Array.from({ length: col.cards }).map((_, i) => (
                    <div
                      key={i}
                      className={`rounded-lg border p-2 ${
                        col.active && i === 0
                          ? "border-[#34dbe6]/45 bg-[#34dbe6]/[0.08]"
                          : "border-white/[0.07] bg-[#0a141d]"
                      }`}
                    >
                      <div className="h-1.5 w-full rounded-full bg-white/45" />
                      <div className="mt-1.5 h-1.5 w-2/3 rounded-full bg-white/20" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </MockBrowserFrame>
      );

    case "saas-timeline":
      return (
        <MockBrowserFrame label="محور زمانی پروژه" badge="فاز ۲">
          <div className="space-y-3 py-1">
            {[
              { label: "طراحی سیستم UI", start: "4%", width: "42%", done: true },
              { label: "توسعه همگام‌سازی زنده", start: "28%", width: "52%", done: false },
              { label: "آزمون بار و استقرار", start: "58%", width: "36%", done: false },
            ].map((bar) => (
              <div key={bar.label}>
                <div className="mb-1 text-[10px] text-[#9eb3be]">{bar.label}</div>
                <div className="relative h-5 rounded-full bg-white/[0.04]">
                  <div
                    className={`absolute top-1 bottom-1 rounded-full ${
                      bar.done ? "bg-[#34dbe6]" : "bg-[#8fcad6]/55"
                    }`}
                    style={{ right: bar.start, width: bar.width }}
                  />
                </div>
              </div>
            ))}
          </div>
        </MockBrowserFrame>
      );

    case "saas-team":
      return (
        <MockBrowserFrame label="اعضای فضای کاری" badge="آنلاین: ۴">
          <div className="space-y-2">
            {[
              { name: "واحد فرانت‌اند", load: "۷۲٪" },
              { name: "واحد بک‌اند", load: "۶۴٪" },
              { name: "طراحی محصول", load: "۵۸٪" },
            ].map((team) => (
              <div
                key={team.name}
                className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2.5 text-[10.5px]"
              >
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#34dbe6]" />
                  <span className="text-[#eef4f7]">{team.name}</span>
                </div>
                <span className="font-mono text-[#8fcad6]">{team.load}</span>
              </div>
            ))}
          </div>
        </MockBrowserFrame>
      );

    case "ai-chat":
      return (
        <MockBrowserFrame label="گفتگوی جریانی با اسناد" badge="RAG">
          <div className="space-y-2.5">
            <div className="mr-auto max-w-[78%] rounded-2xl rounded-tl-sm border border-white/[0.1] bg-white/[0.05] px-3 py-2 text-[10.5px] text-[#dce8ee]">
              شرایط فسخ قرارداد در بند ۴ چیست؟
            </div>
            <div className="ml-auto max-w-[92%] rounded-2xl rounded-tr-sm border border-[#34dbe6]/35 bg-[#34dbe6]/[0.08] px-3 py-2.5 text-[10.5px] leading-relaxed text-[#eef4f7]">
              مطابق صفحه ۱۲ قرارداد نمونه، هر یک از طرفین با اعلام کتبی ۳۰ روز قبل می‌توانند همکاری را متوقف کنند.
              <span className="mr-1.5 inline-block rounded bg-[#34dbe6]/20 px-1.5 py-0.5 text-[9px] text-[#8fcad6]">
                منبع [۱]
              </span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#070f17] px-3 py-2 text-[10px] text-[#8ea3af]">
              <span>پرسش از اسناد بارگذاری‌شده...</span>
              <span className="rounded-md bg-[#34dbe6]/20 px-2 py-0.5 text-[9px] text-[#34dbe6]">ارسال</span>
            </div>
          </div>
        </MockBrowserFrame>
      );

    case "ai-docs":
      return (
        <MockBrowserFrame label="کتابخانه اسناد" badge="ایندکس‌شده">
          <div className="space-y-2">
            {[
              { title: "راهنمای_معماری_سرویس.pdf", state: "آماده" },
              { title: "مستندات_قرارداد_نمونه.pdf", state: "آماده" },
              { title: "گزارش_تحلیل_فصلی.docx", state: "در حال پردازش" },
            ].map((doc, i) => (
              <div
                key={doc.title}
                className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2.5 text-[10.5px]"
              >
                <span dir="ltr" className="truncate font-mono text-[10px] text-[#c5d7e0]">
                  {doc.title}
                </span>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[9.5px] ${
                    i < 2
                      ? "bg-[#34dbe6]/12 text-[#8fcad6]"
                      : "bg-amber-300/12 text-amber-200"
                  }`}
                >
                  {doc.state}
                </span>
              </div>
            ))}
          </div>
        </MockBrowserFrame>
      );

    case "ai-citations":
      return (
        <MockBrowserFrame label="تطبیق پاسخ با متن منبع" badge="دقت بالا">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
              <div className="text-[9.5px] font-medium text-[#8ea3af]">پاسخ تولیدشده</div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-white/55" />
              <div className="mt-1.5 h-1.5 w-4/5 rounded-full bg-white/35" />
              <div className="mt-1.5 h-1.5 w-3/5 rounded-full bg-[#34dbe6]/70" />
            </div>
            <div className="rounded-xl border border-[#34dbe6]/35 bg-[#34dbe6]/[0.06] p-3">
              <div className="text-[9.5px] font-medium text-[#8fcad6]">بخش استخراج‌شده (صفحه ۱۲)</div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-[#34dbe6]/55" />
              <div className="mt-1.5 h-1.5 w-5/6 rounded-full bg-white/40" />
              <div className="mt-1.5 h-1.5 w-2/3 rounded-full bg-white/25" />
            </div>
          </div>
        </MockBrowserFrame>
      );

    case "permona-map":
      return (
        <MockBrowserFrame label="نقشه املاک و پروژه‌های مشهد" badge="پرمونا">
          <div className="relative h-36 overflow-hidden rounded-xl border border-white/[0.08] bg-[#071421]">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(143,202,214,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(143,202,214,0.08)_1px,transparent_1px)] bg-[size:20px_20px]" />
            <div className="absolute inset-x-4 top-3 flex items-center gap-1.5">
              <span className="rounded-full border border-[#34dbe6]/35 bg-[#0a1620]/85 px-2.5 py-0.5 text-[9px] text-[#8fcad6]">
                پروژه‌های ساختمانی
              </span>
              <span className="rounded-full border border-white/[0.1] bg-[#0a1620]/80 px-2.5 py-0.5 text-[9px] text-[#b9ccd5]">
                آگهی‌های فروش
              </span>
            </div>
            <div className="absolute left-[42%] top-[52%] h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#34dbe6]/18 blur-md" />
            <span className="absolute left-[42%] top-[52%] h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#eef4f7] bg-[#34dbe6] shadow-[0_0_16px_#34dbe6]" />
            <span className="absolute left-[68%] top-[42%] h-2.5 w-2.5 rounded-full bg-[#34dbe6]/80" />
            <span className="absolute left-[24%] top-[68%] h-2.5 w-2.5 rounded-full bg-[#8fcad6]" />
            <span className="absolute left-[76%] top-[72%] h-2 w-2 rounded-full bg-amber-300/85" />
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-lg border border-white/[0.1] bg-[#08121b]/88 px-2.5 py-1.5 text-[9.5px]">
              <span className="text-[#eef4f7]">موقعیت پروژه در نقشه</span>
              <span className="text-[#34dbe6]">مشاهده جزئیات</span>
            </div>
          </div>
        </MockBrowserFrame>
      );

    case "permona-listings":
      return (
        <MockBrowserFrame label="جستجو و آگهی‌های ملکی" badge="فیلتر">
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              {["همه", "فروش", "پیش‌فروش"].map((chip, i) => (
                <span
                  key={chip}
                  className={`rounded-full border px-2.5 py-0.5 text-[9.5px] ${
                    i === 0
                      ? "border-[#34dbe6]/45 bg-[#34dbe6]/12 text-[#8fcad6]"
                      : "border-white/[0.08] bg-white/[0.025] text-[#9eb3be]"
                  }`}
                >
                  {chip}
                </span>
              ))}
            </div>
            {[
              { tag: "پیش‌فروش", tone: "text-[#8fcad6]" },
              { tag: "فروش آپارتمان", tone: "text-[#c5d7e0]" },
            ].map((item) => (
              <div
                key={item.tag}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-2.5"
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="h-2 w-24 rounded-full bg-white/65" />
                  <div className="h-1.5 w-16 rounded-full bg-white/25" />
                </div>
                <span className={`shrink-0 rounded-full border border-white/[0.1] bg-[#0a141d] px-2 py-0.5 text-[9px] ${item.tone}`}>
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        </MockBrowserFrame>
      );

    case "permona-progress":
      return (
        <MockBrowserFrame label="وضعیت پروژه و سازندگان" badge="روند ساخت">
          <div className="space-y-3 py-1">
            {[
              { label: "گودبرداری و فونداسیون", width: "100%", active: true },
              { label: "اسکلت و سقف", width: "78%", active: true },
              { label: "نازک‌کاری و نما", width: "40%", active: false },
            ].map((stage) => (
              <div key={stage.label}>
                <div className="mb-1 flex items-center justify-between text-[9.5px] text-[#b9ccd5]">
                  <span>{stage.label}</span>
                  <span className={stage.active ? "text-[#34dbe6]" : "text-[#8ea3af]"}>
                    {stage.width}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className={`h-full rounded-full ${
                      stage.active ? "bg-[#34dbe6]" : "bg-[#8fcad6]/55"
                    }`}
                    style={{ width: stage.width }}
                  />
                </div>
              </div>
            ))}
            <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-[9.5px] text-[#9eb3be]">
              <span>مشخصات سازنده و سوابق</span>
              <span className="h-2 w-2 rounded-full bg-[#34dbe6]" />
            </div>
          </div>
        </MockBrowserFrame>
      );

    case "template-showcase":
      return (
        <MockBrowserFrame label="معرفی پروژه‌ها و فایل‌های فروش" badge="قالب مشترک">
          <div className="space-y-2.5">
            <div className="rounded-xl border border-white/[0.08] bg-gradient-to-l from-[#12303c] to-[#0a1822] p-3">
              <div className="h-2 w-24 rounded-full bg-white/75" />
              <div className="mt-1.5 h-1.5 w-36 rounded-full bg-white/30" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {["پروژه در حال ساخت", "فایل فروش"].map((item) => (
                <div key={item} className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-2.5">
                  <div className="h-11 rounded-lg bg-[#0d2230]" />
                  <div className="mt-2 text-[9.5px] text-[#c5d7e0]">{item}</div>
                </div>
              ))}
            </div>
          </div>
        </MockBrowserFrame>
      );

    case "template-branding":
      return (
        <MockBrowserFrame label="شخصی‌سازی برای هر شرکت" badge="White-Label">
          <div className="grid grid-cols-2 gap-2.5">
            {[
              { name: "هلدینگ آسا", tone: "border-[#34dbe6]/35 bg-[#34dbe6]/[0.07]" },
              { name: "گروه سارینا", tone: "border-teal-300/35 bg-teal-300/[0.07]" },
            ].map((brand) => (
              <div key={brand.name} className={`rounded-xl border p-3 ${brand.tone}`}>
                <div className="text-[10.5px] font-semibold text-[#eef4f7]">{brand.name}</div>
                <div className="mt-2 space-y-1.5">
                  <div className="h-1.5 w-full rounded-full bg-white/40" />
                  <div className="h-1.5 w-2/3 rounded-full bg-white/25" />
                  <div className="mt-2 h-5 rounded-md bg-white/[0.08]" />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2.5 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-1.5 text-center text-[9.5px] text-[#8ea3af]">
            ساختار و قابلیت‌های مشترک + برند و محتوای اختصاصی
          </div>
        </MockBrowserFrame>
      );

    case "template-tour":
      return (
        <MockBrowserFrame label="تور مجازی ۳۶۰ درجه" badge="چندرسانه‌ای">
          <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-xl border border-white/[0.08] bg-[radial-gradient(circle_at_center,rgba(52,219,230,0.16),rgba(7,15,24,0.96)_72%)]">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#34dbe6]/45 bg-[#0a1822]/75 text-xs font-mono font-bold text-[#34dbe6] shadow-[0_0_24px_rgba(52,219,230,0.22)]">
              360°
            </div>
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between text-[9.5px] text-[#b9ccd5]">
              <span>گالری تصاویر پروژه</span>
              <span className="text-[#34dbe6]">نمای تعاملی</span>
            </div>
          </div>
        </MockBrowserFrame>
      );

    case "sportify-architecture":
      return (
        <MockBrowserFrame label="معماری فول‌استک Sportify" badge="در حال توسعه">
          <div className="space-y-2.5">
            {[
              { layer: "Frontend UI", tech: "Next.js • TypeScript • Tailwind CSS", tone: "border-[#34dbe6]/35 bg-[#34dbe6]/[0.07]" },
              { layer: "Server Logic", tech: "Next.js Server-Side", tone: "border-white/[0.1] bg-white/[0.03]" },
              { layer: "Database Layer", tech: "PostgreSQL", tone: "border-amber-300/30 bg-amber-300/[0.06]" },
            ].map((row) => (
              <div
                key={row.layer}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-[10px] ${row.tone}`}
              >
                <span className="font-semibold text-[#eef4f7]">{row.layer}</span>
                <span dir="ltr" className="truncate font-mono text-[9.5px] text-[#a7bac4]">
                  {row.tech}
                </span>
              </div>
            ))}
          </div>
        </MockBrowserFrame>
      );

    case "sportify-stack":
      return (
        <MockBrowserFrame label="پشته فنی پروژه" badge="Solo Project">
          <div className="grid grid-cols-2 gap-2">
            {[
              { name: "Next.js", role: "Frontend & Backend" },
              { name: "TypeScript", role: "Type Safety" },
              { name: "Tailwind CSS", role: "Responsive UI" },
              { name: "PostgreSQL", role: "Database" },
            ].map((item) => (
              <div
                key={item.name}
                className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-2.5"
              >
                <div dir="ltr" className="font-mono text-[10.5px] font-semibold text-[#eef4f7]">
                  {item.name}
                </div>
                <div dir="ltr" className="mt-0.5 text-[9px] text-[#8ea3af]">
                  {item.role}
                </div>
              </div>
            ))}
          </div>
        </MockBrowserFrame>
      );

    case "sportify-preview":
      return (
        <MockBrowserFrame label="استقرار پیش‌نمایش زنده" badge="Vercel">
          <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-amber-300/25 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.09),rgba(7,15,24,0.94)_74%)] px-4 py-7 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-300/10 px-2.5 py-0.5 text-[9.5px] font-semibold text-amber-200">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-300" aria-hidden="true" />
              در حال توسعه
            </span>
            <div dir="ltr" className="font-mono text-[10px] text-[#c5d7e0]">
              sportify-seven-eta.vercel.app
            </div>
            <div className="text-[9.5px] text-[#8ea3af]">
              نسخه پیش‌نمایش فعال روی Vercel
            </div>
          </div>
        </MockBrowserFrame>
      );
  }
}
