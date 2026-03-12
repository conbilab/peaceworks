export default function PeaceworksLandingPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* 전역 배경: 은은한 그라디언트 베이스 */}
      <div className="fixed inset-0 -z-20 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(16,185,129,0.12),transparent)]" />
      <div className="fixed inset-0 -z-20 bg-[radial-gradient(ellipse_60%_40%_at_80%_100%,rgba(147,51,234,0.1),transparent)]" />
      {/* ========== 헤더 ========== */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a
            href="#"
            className="text-xl font-bold tracking-tight text-emerald-400"
          >
            피스웍스
          </a>
          <nav className="hidden gap-8 md:flex">
            <a
              href="#hero"
              className="text-sm text-zinc-300 transition hover:text-emerald-400"
            >
              홈
            </a>
            <a
              href="#services"
              className="text-sm text-zinc-300 transition hover:text-emerald-400"
            >
              서비스
            </a>
            <a
              href="#how"
              className="text-sm text-zinc-300 transition hover:text-emerald-400"
            >
              이렇게 도와드립니다
            </a>
            <a
              href="#pricing"
              className="text-sm text-zinc-300 transition hover:text-emerald-400"
            >
              가격
            </a>
            <a
              href="#ceo"
              className="text-sm text-zinc-300 transition hover:text-emerald-400"
            >
              대표소개
            </a>
            <a
              href="#portfolio"
              className="text-sm text-zinc-300 transition hover:text-emerald-400"
            >
              포트폴리오
            </a>
            <a
              href="/services/coaching"
              className="text-sm text-zinc-300 transition hover:text-emerald-400"
            >
              코칭
            </a>
            <a
              href="#contact"
              className="text-sm text-zinc-300 transition hover:text-emerald-400"
            >
              문의
            </a>
          </nav>
        </div>
      </header>

      {/* ========== 히어로 ========== */}
      <section
        id="hero"
        className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-16"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-purple-950/30 to-emerald-950/25" />
        <div className="absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute bottom-1/4 right-0 h-80 w-80 rounded-full bg-purple-500/10 blur-[100px]" />
        <div className="relative mx-auto max-w-4xl text-center">
          <span className="mb-4 inline-block rounded-full border border-emerald-500/50 bg-emerald-500/10 px-4 py-1.5 text-sm font-medium text-emerald-400">
            대전 소상공인 전문
          </span>
          <h1 className="mb-6 text-3xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            <span className="block text-zinc-100">
              대전 사장님, 10년차 마케터를
            </span>
            <span className="block bg-gradient-to-r from-emerald-400 to-emerald-300 bg-clip-text text-transparent">
              월 50만원에 채용하세요
            </span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-base text-zinc-400 lg:text-xl">
            직원 뽑을 필요 없어요. 4대보험도 없어요. 성과 나는 마케팅만
            해드립니다.
          </p>
          <div className="flex flex-col justify-center gap-4 md:flex-row">
            <a
              href="#contact"
              className="rounded-lg bg-emerald-500 px-6 py-3 font-medium text-zinc-900 transition hover:bg-emerald-400"
            >
              무료 사업 진단 신청하기 (1시간 30분)
            </a>
            <a
              href="#services"
              className="rounded-lg border border-zinc-600 px-6 py-3 font-medium text-zinc-300 transition hover:border-emerald-500 hover:text-emerald-400"
            >
              서비스 알아보기
            </a>
          </div>
        </div>
      </section>

      {/* ========== 서비스 소개 ========== */}
      <section
        id="services"
        className="relative border-t border-zinc-800/80 py-20 px-4"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-950/15 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-[radial-gradient(ellipse_80%_100%_at_50%_100%,rgba(16,185,129,0.08),transparent)] -z-10" />
        <div className="relative mx-auto max-w-6xl">
          <h2 className="mb-4 text-center text-3xl font-bold text-zinc-100 sm:text-4xl">
            서비스 소개
          </h2>
          <p className="mx-auto mb-16 max-w-2xl text-center text-zinc-400">
            사장님 사업에 바로 도움 되는 것들만 골랐습니다.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "우리 가게를 알리는 광고 영상",
                desc: "인스타·유튜브에 올릴 영상 만들어드려요. 손님한테 더 많이 보여서 찾아오는 손님이 늘어납니다.",
                icon: "🎬",
                href: "/services/video",
              },
              {
                title: "팔리는 메뉴판·상품 이미지 제작",
                desc: "메뉴판, 상품 사진을 예쁘게 만들어드려요. 보기만 해도 구매하고 싶어지게 해서 매출에 도움이 됩니다.",
                icon: "🖼️",
                href: "/services/image",
              },
              {
                title: "사장님 대신 일하는 자동화 시스템",
                desc: "예약 확인, 알림 보내기 같은 반복 일을 자동으로 처리해드려요. 사장님이 손님 응대에만 집중할 수 있습니다.",
                icon: "⚙️",
                href: "/services/automation",
              },
              {
                title: "SNS·광고 대신 운영해드립니다",
                desc: "인스타, 페이스북, 네이버 광고를 대신 올리고 관리해드려요. 광고 잘 모르셔도 괜찮습니다.",
                icon: "📢",
                href: "/services/marketing",
              },
              {
                title: "매출 올리는 사업 전략 코칭",
                desc: "지금 사업을 점검하고, 어디를 손봐야 매출이 나는지 단계별로 같이 잡아드려요.",
                icon: "📋",
                href: "/services/business",
              },
              {
                title: "더 잘 팔리게 상품 개선하기",
                desc: "어떤 메뉴·상품을 어떻게 만들고 보여줘야 더 잘 팔리는지 컨설팅해드려요.",
                icon: "📦",
                href: "/services/product",
              },
              {
                title: "8단계 성장 코칭",
                desc: "검증된 비즈니스 성장 시스템으로 함께 성장합니다",
                icon: "🏆",
                href: "/services/coaching",
              },
            ].map((item, i) => (
              <a
                key={i}
                href={item.href}
                className="group block rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 transition hover:border-emerald-500/50 hover:bg-zinc-900 hover:shadow-lg hover:shadow-emerald-500/5"
              >
                <span className="mb-3 block text-2xl">{item.icon}</span>
                <h3 className="mb-2 text-lg font-semibold text-zinc-100 group-hover:text-emerald-400">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-400">{item.desc}</p>
                <p className="mt-3 text-xs font-medium text-emerald-400/90">
                  자세히 보기 →
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 이렇게 도와드립니다 ========== */}
      <section
        id="how"
        className="relative border-t border-zinc-800/80 py-20 px-4"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-purple-950/15 via-transparent to-transparent" />
        <div className="absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-purple-500/5 blur-[100px] -z-10" />
        <div className="relative mx-auto max-w-4xl">
          <h2 className="mb-4 text-center text-3xl font-bold text-zinc-100 sm:text-4xl">
            이렇게 도와드립니다
          </h2>
          <p className="mx-auto mb-16 max-w-2xl text-center text-zinc-400">
            대전 소상공인 사장님을 위한 단계별 진행 과정입니다.
          </p>
          <div className="space-y-4">
            {[
              {
                step: 1,
                title: "무료 사업 진단",
                desc: "1시간 30분, 완전 무료",
              },
              {
                step: 2,
                title: "현재 사업 체크 및 분석",
                desc: "현재 상태를 정확히 파악합니다",
              },
              {
                step: 3,
                title: "비즈니스 업 교육 시작",
                desc: "월 50만원 / 사외 마케팅이사",
              },
              {
                step: 4,
                title: "마케팅 실행",
                desc: "랜딩페이지·홈페이지·콘텐츠·광고",
              },
              {
                step: 5,
                title: "업무 자동화로 시간 절약",
                desc: "반복 업무를 줄이고 효율을 높입니다",
              },
              {
                step: 6,
                title: "사업 확장 및 지속 성장",
                desc: "단계별 성과를 바탕으로 확장합니다",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex gap-6 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-emerald-500/50"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-lg font-bold text-emerald-400">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 대표자 소개 ========== */}
      <section
        id="ceo"
        className="relative border-t border-zinc-800/80 py-20 px-4"
      >
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute left-0 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-emerald-500/5 blur-[80px] -z-10" />
        <div className="relative mx-auto max-w-4xl">
          <h2 className="mb-4 text-center text-3xl font-bold text-zinc-100 sm:text-4xl">
            대표자 소개
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-center text-lg font-medium text-emerald-400/90">
            영상·마케팅 11년, 매장 1개를 90개로 키운 현장 전문가
          </p>
          {/* 경력 뱃지: emerald / purple 교차 */}
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {[
              "영상제작 11년",
              "마케팅 6년",
              "제작 영상 500개+",
              "매장 1→90개 성장",
              "광고회사 출신",
              "소상공인 상담 100명+",
              "전국 대학교 강의",
              "콘텐츠진흥원 강의",
              "대전시 주관사업 참여",
              "라이브커머스 진행",
            ].map((label, i) => (
              <span
                key={i}
                className={
                  i % 2 === 0
                    ? "rounded-full border border-emerald-500/50 bg-emerald-500/10 px-3 py-1.5 text-sm font-medium text-emerald-400"
                    : "rounded-full border border-purple-500/50 bg-purple-500/10 px-3 py-1.5 text-sm font-medium text-purple-400"
                }
              >
                {label}
              </span>
            ))}
          </div>
          {/* 숫자 강조 카드 4개 */}
          <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: "영상 제작", value: "500개+" },
              { label: "소상공인 상담", value: "100명+" },
              { label: "매장 성장", value: "1→90개" },
              { label: "마케팅 경력", value: "6년" },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 py-5 text-center transition hover:border-emerald-500/50 hover:bg-emerald-500/10"
              >
                <p className="text-2xl font-bold text-emerald-400 sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-300">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
          {/* 본문 */}
          <div className="mb-10 space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8">
            <p className="text-zinc-300 leading-relaxed">
              광고회사에서 1년 6개월간 마케팅 실무를 익히고, 이후 세차 기계 회사
              마케팅을 4년간 진두지휘해 매장 1개를 90개로 성장시켰습니다.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              한남대·수원대·한밭대·진주대·인덕대 등 전국 대학교 강의,
              경기콘텐츠진흥원·대전콘텐츠진흥원 강의 및 멘토링, 대전시 주관사업
              참여, 지원사업 심사위원까지.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              소상공인 100명 이상을 직접 상담하고 멘토링하며 대전 사장님들의
              현실을 누구보다 잘 압니다.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              광고영상·제품영상·유튜브
              바이럴·웹드라마·뮤직비디오·라이브커머스까지 500개 이상의 영상을
              직접 제작했습니다.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              이 모든 경험을 대전 소상공인 사장님께 월 50만원으로 드립니다.
            </p>
          </div>
          {/* 강조 박스: 그라디언트 배경, 좌우 나란히 */}
          <div className="mb-10 overflow-hidden rounded-2xl border border-zinc-700/80 bg-gradient-to-r from-emerald-950/40 via-zinc-900/80 to-purple-950/40 p-6 sm:p-8">
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <p className="text-center text-zinc-400 sm:text-left">
                10년차 마케터를 직원으로 뽑으면{" "}
                <span className="font-semibold text-zinc-300">월 300만원+</span>
              </p>
              <p className="text-center sm:text-right">
                <span className="font-semibold text-emerald-400">
                  피스웍스와 함께하면 월 50만원
                </span>
              </p>
            </div>
          </div>
          {/* 강의/멘토링 기관 로고 자리 (텍스트) */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 px-4 py-6 text-center">
            <p className="text-sm font-medium text-zinc-400">
              한남대 · 수원대 · 한밭대 · 진주대 · 인덕대
              <br />
              경기콘텐츠진흥원 · 대전콘텐츠진흥원 · 대전시
            </p>
            <p className="mt-2 text-xs text-zinc-500">
              강의 및 멘토링 진행 기관 (일부)
            </p>
          </div>
        </div>
      </section>

      {/* ========== 가격 ========== */}
      <section
        id="pricing"
        className="relative border-t border-zinc-800/80 py-20 px-4"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-emerald-950/20 via-transparent to-transparent" />
        <div className="absolute left-1/2 top-0 h-64 w-[600px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[80px] -z-10" />
        <div className="relative mx-auto max-w-5xl">
          <h2 className="mb-4 text-center text-3xl font-bold text-zinc-100 sm:text-4xl">
            가격
          </h2>
          <p className="mx-auto mb-16 max-w-2xl text-center text-zinc-400">
            단계별로 선택 가능한 투명한 가격입니다.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 text-center transition hover:border-emerald-500/50">
              <h3 className="text-lg font-semibold text-zinc-100">
                무료 사업 진단
              </h3>
              <p className="mt-2 text-2xl font-bold text-emerald-400">0원</p>
              <p className="mt-3 text-sm text-zinc-400">
                1시간 30분 현재 사업 진단
              </p>
              <a
                href="#contact"
                className="mt-4 inline-block rounded-lg bg-zinc-700 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:bg-zinc-600"
              >
                신청하기
              </a>
            </div>
            <div className="rounded-xl border-2 border-emerald-500/50 bg-zinc-900/50 p-6 text-center transition hover:border-emerald-500">
              <p className="text-xs font-medium uppercase tracking-wider text-emerald-400">
                추천
              </p>
              <h3 className="mt-1 text-lg font-semibold text-zinc-100">
                월 정기 코칭
              </h3>
              <p className="mt-2 text-2xl font-bold text-emerald-400">
                월 50만원
              </p>
              <p className="mt-3 text-sm text-zinc-400">
                사외 마케팅이사 역할, 교육+컨설팅+전략
              </p>
              <a
                href="#contact"
                className="mt-4 inline-block rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-zinc-900 transition hover:bg-emerald-400"
              >
                문의하기
              </a>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 text-center transition hover:border-purple-500/50">
              <h3 className="text-lg font-semibold text-zinc-100">
                마케팅 실행
              </h3>
              <p className="mt-2 text-2xl font-bold text-purple-400">
                별도 문의
              </p>
              <p className="mt-3 text-sm text-zinc-400">
                랜딩페이지, 광고대행, 콘텐츠 제작
              </p>
              <a
                href="#contact"
                className="mt-4 inline-block rounded-lg bg-zinc-700 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:bg-zinc-600"
              >
                문의하기
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 포트폴리오 ========== */}
      <section
        id="portfolio"
        className="relative border-t border-zinc-800/80 py-20 px-4"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-500/10 blur-[100px] -z-10" />
        <div className="relative mx-auto max-w-6xl">
          <h2 className="mb-4 text-center text-3xl font-bold text-zinc-100 sm:text-4xl">
            포트폴리오
          </h2>
          <p className="mx-auto mb-16 max-w-2xl text-center text-zinc-400">
            그동안 진행한 프로젝트와 성과 사례입니다.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 transition hover:border-purple-500/50"
              >
                <div className="aspect-video bg-gradient-to-br from-zinc-800 to-zinc-800/80 flex items-center justify-center text-zinc-500">
                  프로젝트 {n}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-zinc-200">
                    프로젝트 제목 {n}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-500">
                    카테고리 · 간단 설명
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 문의 폼 ========== */}
      <section
        id="contact"
        className="relative border-t border-zinc-800/80 py-20 px-4"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-950/20 via-zinc-950 to-purple-950/20" />
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-[120px] -z-10" />
        <div className="relative mx-auto max-w-xl">
          <h2 className="mb-4 text-center text-3xl font-bold text-zinc-100 sm:text-4xl">
            무료 사업 진단 신청
          </h2>
          <p className="mx-auto mb-10 max-w-md text-center text-zinc-400">
            지금 신청하시면 1시간 30분 무료로 사업을 진단해드립니다. 대전 지역
            소상공인만 신청 가능합니다.
          </p>
          <form action="#" method="post" className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="mb-1 block text-sm font-medium text-zinc-300"
              >
                이름 / 회사명
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                placeholder="이름 또는 회사명"
              />
            </div>
            <div>
              <label
                htmlFor="contact"
                className="mb-1 block text-sm font-medium text-zinc-300"
              >
                연락처
              </label>
              <input
                id="contact"
                name="contact"
                type="tel"
                required
                className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                placeholder="연락 가능한 번호 또는 이메일"
              />
            </div>
            <div>
              <label
                htmlFor="service"
                className="mb-1 block text-sm font-medium text-zinc-300"
              >
                관심 서비스
              </label>
              <select
                id="service"
                name="service"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-zinc-100 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              >
                <option value="">선택해 주세요</option>
                <option value="video">우리 가게를 알리는 광고 영상</option>
                <option value="image">팔리는 메뉴판·상품 이미지</option>
                <option value="automation">사장님 대신 일하는 자동화</option>
                <option value="marketing">SNS·광고 대신 운영</option>
                <option value="consulting">매출 올리는 사업 전략 코칭</option>
                <option value="product">더 잘 팔리게 상품 개선</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="message"
                className="mb-1 block text-sm font-medium text-zinc-300"
              >
                문의 내용
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                placeholder="간단한 문의 내용을 적어주세요."
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-emerald-500 py-3 font-medium text-zinc-900 transition hover:bg-emerald-400"
            >
              무료 진단 신청하기
            </button>
          </form>
        </div>
      </section>

      {/* ========== 푸터 ========== */}
      <footer className="relative border-t border-zinc-800/80 py-12 px-4">
        <div className="absolute inset-0 -z-10 bg-zinc-950/95" />
        <div className="relative mx-auto max-w-6xl">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="text-xl font-bold text-emerald-400">피스웍스</div>
            <nav className="flex gap-6 text-sm text-zinc-500">
              <a href="#services" className="transition hover:text-emerald-400">
                서비스
              </a>
              <a href="#how" className="transition hover:text-emerald-400">
                이렇게 도와드립니다
              </a>
              <a href="#pricing" className="transition hover:text-emerald-400">
                가격
              </a>
              <a
                href="#portfolio"
                className="transition hover:text-emerald-400"
              >
                포트폴리오
              </a>
              <a href="#contact" className="transition hover:text-emerald-400">
                문의
              </a>
            </nav>
          </div>
          <p className="mt-8 text-center text-sm text-zinc-600">
            © {new Date().getFullYear()} Peaceworks. All rights reserved.
          </p>
        </div>
      </footer>

      {/* ========== 카카오톡 상담 고정 버튼 ========== */}
      <a
        href="https://pf.kakao.com/_example"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#FEE500] text-zinc-900 shadow-lg transition hover:scale-105 hover:shadow-emerald-500/20"
        aria-label="카카오톡 상담"
      >
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden
        >
          <path d="M12 3c5.8 0 10.5 3.66 10.5 8.18 0 4.52-4.7 8.18-10.5 8.18-1.1 0-2.16-.16-3.14-.46-.36 1.03-.9 1.97-1.6 2.8L12 21l-2.76-7.38c-.7-.83-1.24-1.77-1.6-2.8-.98.3-2.04.46-3.14.46C6.2 19.36 1.5 15.7 1.5 11.18 1.5 6.66 6.2 3 12 3z" />
        </svg>
      </a>
    </div>
  );
}
