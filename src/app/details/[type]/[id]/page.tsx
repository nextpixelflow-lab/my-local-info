import Link from "next/link";
import localData from "../../../../../public/data/local-info.json";
import { notFound } from "next/navigation";

interface InfoItem {
  id: string;
  name: string;
  category: string;
  startDate: string;
  endDate: string;
  location: string;
  target: string;
  summary: string;
  link: string;
}

interface DetailPageProps {
  params: Promise<{
    type: string;
    id: string;
  }>;
}

export async function generateStaticParams() {
  const { events, benefits } = localData;

  const eventPaths = events.map((event: InfoItem) => ({
    type: "event",
    id: event.id,
  }));

  const benefitPaths = benefits.map((benefit: InfoItem) => ({
    type: "benefit",
    id: benefit.id,
  }));

  return [...eventPaths, ...benefitPaths];
}

export default async function DetailPage({ params }: DetailPageProps) {
  const { type, id } = await params;
  const { events, benefits } = localData as { events: InfoItem[]; benefits: InfoItem[] };

  const item =
    type === "event"
      ? events.find((e: InfoItem) => e.id === id)
      : benefits.find((b: InfoItem) => b.id === id);

  if (!item) {
    notFound();
  }

  const isEvent = type === "event";
  const themeColor = isEvent ? "text-sky-500" : "text-emerald-500";
  const bgColor = isEvent ? "bg-sky-50" : "bg-emerald-50";

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* 상단 네비게이션 */}
      <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-lg font-black tracking-tighter text-slate-800">
            우리 동네 소식통
          </Link>
          <Link
            href="/"
            className="rounded-full bg-slate-100 px-4 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-200 transition-colors"
          >
            ← 목록으로
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-3xl px-6 py-12 lg:py-20">
        {/* 카테고리 배지 */}
        <div className="mb-6">
          <span className={`inline-block rounded-md ${bgColor} px-3 py-1 text-xs font-black tracking-widest ${themeColor} uppercase`}>
            {item.category}
          </span>
        </div>

        {/* 제목 */}
        <h1 className="mb-10 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl">
          {item.name}
        </h1>

        {/* 주요 정보 요약 카드 */}
        <div className="mb-12 overflow-hidden rounded-3xl border border-slate-100 bg-slate-50/50 p-8 sm:p-10">
          <dl className="grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="mb-1 text-[10px] font-black uppercase tracking-widest text-slate-400">일시/기간</dt>
              <dd className="text-base font-bold text-slate-700">
                {item.startDate} {item.endDate && item.endDate !== "-" && `~ ${item.endDate}`}
              </dd>
            </div>
            <div>
              <dt className="mb-1 text-[10px] font-black uppercase tracking-widest text-slate-400">장소/지역</dt>
              <dd className="text-base font-bold text-slate-700">{item.location}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="mb-1 text-[10px] font-black uppercase tracking-widest text-slate-400">대상</dt>
              <dd className="text-base font-bold text-slate-700">{item.target}</dd>
            </div>
          </dl>
        </div>

        {/* 상세 설명 (전문) */}
        <section className="mb-16">
          <h2 className="mb-6 text-xl font-black text-slate-900">상세 내용</h2>
          <div className="space-y-6 text-lg font-medium leading-relaxed text-slate-600">
            <p>{item.summary}</p>
            <p>
              이 정보는 성남시 우리 동네 소식통이 제공하는 공공데이터 기반 정보입니다. 
              더 자세한 내용이나 신청 방법은 아래 공식 사이트 링크를 통해 확인하실 수 있습니다.
            </p>
            <p className="rounded-2xl bg-slate-50 p-6 text-sm font-bold text-slate-400 italic">
              * 위 내용은 공공데이터포털 자료를 바탕으로 작성되었으며, 실제 상이할 수 있으니 공식 공고를 반드시 확인하시기 바랍니다.
            </p>
          </div>
        </section>

        {/* 액션 버튼 그룹 */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex flex-1 items-center justify-center gap-2 rounded-2xl py-5 text-base font-black tracking-widest text-white shadow-xl transition-all active:scale-95 ${
              isEvent ? "bg-sky-500 shadow-sky-100 hover:bg-sky-600" : "bg-emerald-500 shadow-emerald-100 hover:bg-emerald-600"
            }`}
          >
            자세히 보기 (공식 사이트) →
          </a>
          <Link
            href="/"
            className="flex items-center justify-center rounded-2xl bg-slate-900 px-8 py-5 text-base font-black tracking-widest text-white shadow-xl shadow-slate-200 transition-all hover:bg-slate-800 active:scale-95"
          >
            목록으로 돌아가기
          </Link>
        </div>
      </main>

      {/* 푸터 */}
      <footer className="border-t border-slate-100 bg-slate-50 py-12 text-center">
        <p className="text-[10px] font-black tracking-widest text-slate-300 uppercase">
          &copy; 2026 Seongnam Life Info Details Page.
        </p>
      </footer>
    </div>
  );
}
