import Link from "next/link";

/** 나머지 서비스 목록 (광고 영상 제외 5개) */
const OTHER_SERVICES = [
  {
    title: "팔리는 메뉴판·상품 이미지 제작",
    desc: "메뉴판, 상품 사진을 예쁘게 만들어드려요.",
    icon: "🖼️",
    href: "/services/image",
  },
  {
    title: "사장님 대신 일하는 자동화 시스템",
    desc: "예약 확인, 알림 보내기 같은 반복 일을 자동으로.",
    icon: "⚙️",
    href: "/services/automation",
  },
  {
    title: "SNS·광고 대신 운영해드립니다",
    desc: "인스타, 페이스북, 네이버 광고를 대신 올리고 관리.",
    icon: "📢",
    href: "/services/marketing",
  },
  {
    title: "매출 올리는 사업 전략 코칭",
    desc: "지금 사업을 점검하고 단계별로 같이 잡아드려요.",
    icon: "📋",
    href: "/services/business",
  },
  {
    title: "더 잘 팔리게 상품 개선하기",
    desc: "어떤 메뉴·상품을 어떻게 보여줘야 더 잘 팔리는지.",
    icon: "📦",
    href: "/services/product",
  },
];

/** 포트폴리오 갤러리 빈 카드 개수 */
const GALLERY_COUNT = 5;

export default function VideoServicePage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* 메인과 동일한 배경: 그린+퍼플 그라디언트 */}
      <div className="fixed inset-0 -z-20 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(16,185,129,0.12),transparent)]" />
      <div className="fixed inset-0 -z-20 bg-[radial-gradient(ellipse_60%_40%_at_80%_100%,rgba(147,51,234,0.1),transparent)]" />

      <div className="relative mx-auto max-w-4xl px-4 pt-8 pb-24">
        {/* ========== 상단: 뒤로가기 ========== */}
        <nav className="mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-600 bg-zinc-900/60 px-5 py-3 text-base font-medium text-zinc-300 transition hover:border-emerald-500/70 hover:bg-emerald-500/10 hover:text-emerald-400"
          >
            <span aria-hidden>←</span>
            메인으로
          </Link>
        </nav>

        {/* ========== 서비스 설명 섹션 ========== */}
        <section className="mb-16">
          <span className="mb-3 inline-block text-3xl" aria-hidden>
            🎬
          </span>
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            우리 가게를 알리는 광고 영상
          </h1>
          <p className="mb-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
            인스타·유튜브에 올릴 영상을 만들어드려요. 손님한테 더 많이 보여서
            찾아오는 손님이 늘어납니다. 대전 소상공인 사장님의 가게와 메뉴를
            돋보이게 편집해, SNS에서 퍼져 나가기 좋은 짧은 광고 영상으로
            제작합니다.
          </p>
          <ul className="space-y-2 text-sm text-zinc-400">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              인스타그램 릴스·스토리용 영상
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              유튜브 쇼츠·홍보용 영상
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              가게 분위기·메뉴 소개에 맞춘 편집
            </li>
          </ul>
        </section>

        {/* ========== 포트폴리오 갤러리 (빈 카드) ========== */}
        <section className="mb-20">
          <h2 className="mb-6 text-xl font-semibold text-zinc-100">
            포트폴리오 갤러리
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: GALLERY_COUNT }, (_, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 transition hover:border-emerald-500/50"
              >
                {/* 영상 썸네일 placeholder */}
                <div className="aspect-video flex items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-800/80 text-zinc-500">
                  영상 {i + 1}
                </div>
                <div className="p-3">
                  <p className="text-sm text-zinc-500">샘플 영상 제목</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========== 다른 서비스들 카드 5개 ========== */}
        <section className="mb-16">
          <h2 className="mb-6 text-xl font-semibold text-zinc-100">
            다른 서비스 알아보기
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {OTHER_SERVICES.map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className="group block rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 transition hover:border-emerald-500/50 hover:bg-zinc-900 hover:shadow-lg hover:shadow-emerald-500/5"
              >
                <span className="mb-2 block text-2xl">{item.icon}</span>
                <h3 className="mb-1 text-base font-semibold text-zinc-100 group-hover:text-emerald-400">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-400">{item.desc}</p>
                <p className="mt-2 text-xs font-medium text-emerald-400/90">
                  자세히 보기 →
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* ========== 문의하기 / 메인으로 버튼 ========== */}
        <section className="flex flex-wrap justify-center gap-4">
          <Link
            href="/#contact"
            className="inline-block rounded-lg bg-emerald-500 px-8 py-3 font-medium text-zinc-900 transition hover:bg-emerald-400"
          >
            문의하기
          </Link>
          <Link
            href="/"
            className="inline-block rounded-lg border border-zinc-600 px-8 py-3 font-medium text-zinc-300 transition hover:border-emerald-500 hover:text-emerald-400"
          >
            메인으로 돌아가기
          </Link>
        </section>
      </div>
    </div>
  );
}
