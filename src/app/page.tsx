import Link from "next/link";
import localData from "../../public/data/local-info.json";

export default function Home() {
  const { events, benefits, lastUpdated } = localData;

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-sky-100">
      {/* 상단 배너 섹션 */}
      <section className="relative h-64 w-full bg-sky-400 overflow-hidden sm:h-80">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-400 to-blue-500"></div>
        <div className="relative mx-auto flex h-full max-w-5xl flex-col justify-center px-6 text-white">
          <span className="mb-2 text-sm font-bold tracking-[0.3em] uppercase opacity-80">성남시 우리 동네 리포트</span>
          <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl">
            우리 동네 <br />
            <span className="text-yellow-200">소식통</span>
          </h1>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-6 py-12 lg:py-20">
        {/* 네이버 블로그 느낌의 상단 장식 */}
        <div className="mb-12 border-b-2 border-slate-900 pb-2">
          <h2 className="text-xl font-black text-slate-900">TODAY'S LOCAL INFO</h2>
        </div>

        {/* 이번 달 행사/축제 섹션 (가로형) */}
        <section className="mb-20">
          <div className="mb-8 flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="text-2xl font-black text-slate-800">
              📅 이번 달 <span className="text-sky-500">행사 & 축제</span>
            </h3>
            <span className="text-xs font-bold text-slate-400 cursor-pointer hover:text-sky-500">전체보기 &rsaquo;</span>
          </div>
          
          <div className="space-y-6">
            {events.map((event, index) => (
              <div
                key={index}
                className="group flex flex-col items-start gap-6 border-b border-slate-50 pb-8 sm:flex-row sm:items-center"
              >
                {/* 왼쪽 날짜 영역 */}
                <div className="flex shrink-0 flex-col items-center justify-center rounded-2xl bg-slate-50 p-4 text-center transition-colors group-hover:bg-sky-50 sm:h-28 sm:w-28">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">APR</span>
                  <span className="text-3xl font-black text-slate-800 leading-none group-hover:text-sky-600 sm:text-4xl">
                    {event.startDate.split('-')[2]}
                  </span>
                </div>
                
                {/* 오른쪽 정보 영역 */}
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="inline-block h-2 w-2 rounded-full bg-sky-400"></span>
                    <span className="text-xs font-bold text-sky-500 tracking-wider font-mono">{event.category}</span>
                    <span className="text-xs font-medium text-slate-400 ml-auto">{event.startDate} ~ {event.endDate}</span>
                  </div>
                  <Link href={`/details/event/${event.id}`}>
                    <h4 className="mb-2 text-xl font-bold leading-tight text-slate-900 group-hover:underline decoration-sky-400 underline-offset-4 cursor-pointer">
                      {event.name}
                    </h4>
                  </Link>
                  <p className="text-base font-medium leading-relaxed text-slate-500 line-clamp-2">
                    {event.summary}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-xs font-bold text-slate-400">
                    <span className="flex items-center gap-1.5"><span className="text-slate-300">📍</span> {event.location}</span>
                    <span className="flex items-center gap-1.5"><span className="text-slate-300">👥</span> {event.target}</span>
                    <Link href={`/details/event/${event.id}`} className="ml-auto text-sky-500 hover:text-sky-600">
                      상세내용 보기 &rsaquo;
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 지원금/혜택 정보 섹션 (초록 테두리 스타일) */}
        <section>
          <div className="mb-8 flex items-center border-b border-slate-100 pb-4">
            <h3 className="text-2xl font-black text-slate-800">
              🌿 추천 <span className="text-emerald-500">지원금 & 혜택</span>
            </h3>
          </div>
          
          <div className="grid gap-8 sm:grid-cols-2">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-[2rem] border-2 border-emerald-500/10 bg-white p-10 transition-all hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/5 active:scale-[0.98]"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="rounded-lg bg-emerald-500 px-3 py-1 text-[10px] font-black tracking-widest text-white uppercase">
                    BEST BENEFIT
                  </span>
                  <div className="text-xs font-black text-emerald-400 italic">
                    {benefit.startDate}
                  </div>
                </div>

                <div className="mb-8">
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold text-emerald-600">
                    <span>대상자:</span>
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5">{benefit.target}</span>
                  </div>
                  <Link href={`/details/benefit/${benefit.id}`}>
                    <h4 className="text-2xl font-bold tracking-tight text-slate-900 group-hover:text-emerald-600 cursor-pointer">
                      {benefit.name}
                    </h4>
                  </Link>
                </div>

                <p className="mb-10 text-base font-medium leading-relaxed text-slate-500">
                  {benefit.summary}
                </p>

                <div className="flex items-center justify-between border-t border-emerald-50 pt-8">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-emerald-300 uppercase">Location</span>
                    <span className="text-sm font-bold text-slate-700">{benefit.location}</span>
                  </div>
                  <Link
                    href={`/details/benefit/${benefit.id}`}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-all shadow-sm"
                  >
                    🔍
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* 하단 푸터 (블로그 스타일로 심플하게) */}
      <footer className="mt-20 border-t border-slate-100 bg-slate-50/50 py-16">
        <div className="mx-auto max-w-5xl px-6">
          <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
            <div>
              <h1 className="text-lg font-black text-slate-800 tracking-tighter">우리 동네 소식통</h1>
              <p className="mt-1 text-xs font-medium text-slate-400">당신의 일상을 더 특별하게 만드는 실시간 지역 정보</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-loose">
                Data: data.go.kr | Updated: {lastUpdated} <br />
                &copy; 2026 Seongnam Life Info.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
