"use client";

import { useState } from "react";
import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Vision · 드림 아키텍처 & 멘탈 무장",
    subtitle: "막연한 꿈을 돈의 수학으로 치환하고, 강철 같은 멘탈을 세팅한다.",
    points: [
      "1억의 수학: 연봉 1억을 위해 하루에 팔아야 할 상품 수를 역산하여 두려움을 없앱니다",
      "스토아 멘탈: 최악의 시나리오를 미리 시각화해 막연한 불안을 파괴합니다",
      "루틴과 초몰입: 하루 4시간 딥 워크 루틴으로 CEO의 뇌를 세팅합니다",
    ],
    color: "from-emerald-500 to-teal-500",
  },
  {
    number: "02",
    title: "Product · 상품 본질 정의 & 차별화",
    subtitle: "고객은 드릴(기능)이 아니라, 벽에 뚫린 구멍(변화된 미래)을 산다.",
    points: [
      "진통제 포지셔닝: 상품을 없으면 고통스러운 진통제로 재정의합니다",
      "가치 방정식: 고객의 노력과 희생을 줄여 경쟁사보다 비싸도 팔리는 구조를 만듭니다",
      "오감 설계: 고객 체험의 세밀한 기획으로 체감 가치를 1.5배 이상 높입니다",
    ],
    color: "from-teal-500 to-cyan-500",
  },
  {
    number: "03",
    title: "Persona · 타겟 해부 & 맘 테스트",
    subtitle: "상상 속의 고객을 버리고, 돈을 쓸 진짜 고객을 현장에서 찾아라.",
    points: [
      "초정밀 타겟팅: 고객이 잠들기 전 겪는 고통과 숨겨진 욕망을 현미경처럼 해부합니다",
      "맘 테스트: 과거의 결제 팩트를 묻는 방법으로 진짜 지불 의사를 검증합니다",
      "경쟁자 파악: 고객이 현재 쓰는 임시방편을 파악해 솔루션을 뾰족하게 다듬습니다",
    ],
    color: "from-cyan-500 to-blue-500",
  },
  {
    number: "04",
    title: "Economics · 마진 설계 & 가격 심리학",
    subtitle: "매출은 허영이고, 수익은 현실이다. 팔수록 남는 구조를 짠다.",
    points: [
      "진짜 원가 해부: 사장의 인건비, 수수료, 마케팅 비용을 모두 포함한 진짜 마진을 찾습니다",
      "가격 심리학: 미끼-주력-프리미엄 3단계로 고객이 자연스럽게 주력 상품을 선택하게 합니다",
      "CAC·LTV 계산: 광고 지출에 대한 두려움을 수치로 없애드립니다",
    ],
    color: "from-blue-500 to-violet-500",
  },
  {
    number: "05",
    title: "Traffic · 고객 유입 & 퍼널 설계",
    subtitle: "마케팅은 돈 싸움이 아니라, 인간의 본능을 자극하는 심리전이다.",
    points: [
      "3초 후킹: 공포·호기심·이득을 자극하는 카피로 스크롤을 멈추게 합니다",
      "사회적 증거: 리뷰·수치·희소성으로 결제를 미루는 습관을 차단합니다",
      "리드 마그넷: 무료 PDF로 잠재 고객 DB를 확보하고 가두리 양식장을 만듭니다",
    ],
    color: "from-violet-500 to-purple-500",
  },
  {
    number: "06",
    title: "Retention · 단골 관리 & LTV 극대화",
    subtitle: "신규 고객을 데려오는 건 빚이고, 기존 고객 유지는 자산이다.",
    points: [
      "골든 타임: 결제 후 7일 이내 예상치 못한 감동으로 재구매의 씨앗을 심습니다",
      "초개인화 CRM: 세일즈 목적이 아닌 진심 어린 안부로 신뢰를 쌓습니다",
      "윈백 시스템: 떠난 고객을 깨우고, 찐팬이 지인을 추천하는 구조를 만듭니다",
    ],
    color: "from-purple-500 to-pink-500",
  },
  {
    number: "07",
    title: "Scale-up · 객단가 상승 & 하이티켓",
    subtitle: "산수(덧셈)의 영역을 넘어, 수학(곱셈)의 영역으로 진입한다.",
    points: [
      "수익의 사다리: 무료→입문→핵심→VIP 초고가로 이어지는 구매 경로를 설계합니다",
      "서비스의 제품화: 노동 시간을 VOD·전자책으로 바꿔 자는 동안에도 매출을 냅니다",
      "하이티켓 런칭: 적은 트래픽으로 압도적인 마진을 남기는 VIP 메뉴를 만듭니다",
    ],
    color: "from-pink-500 to-rose-500",
  },
  {
    number: "08",
    title: "Exit · 오토 비즈니스 & 자동화",
    subtitle: "사업은 당신의 인생이 아니라, 당신이 소유한 자산일 뿐이다.",
    points: [
      "SOP 매뉴얼: 사장의 노하우를 문서화해 초등학생도 따라할 수 있는 매뉴얼을 만듭니다",
      "AI 자동화: Make·Zapier·ChatGPT로 반복 업무를 24시간 AI 직원에게 위임합니다",
      "엑싯 설계: 사장이 3개월 자리를 비워도 회사가 굴러가는 구조를 완성합니다",
    ],
    color: "from-rose-500 to-orange-500",
  },
];

const otherServices = [
  { title: "광고 영상 제작", href: "/services/video", icon: "🎬" },
  { title: "이미지·상세페이지", href: "/services/image", icon: "🖼️" },
  { title: "자동화 시스템", href: "/services/automation", icon: "⚙️" },
  { title: "SNS·광고 대행", href: "/services/marketing", icon: "📱" },
  { title: "사업 전략 코칭", href: "/services/business", icon: "💼" },
  { title: "상품 개선 컨설팅", href: "/services/product", icon: "🎯" },
];

export default function CoachingPage() {
  const [openStep, setOpenStep] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* 헤더 */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-gray-950/90 backdrop-blur-sm border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-emerald-400">
            Peaceworks
          </Link>
          <a
            href="https://open.kakao.com/o/your-kakao-link"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold hover:bg-yellow-300 transition-colors"
          >
            💬 카카오톡 상담
          </a>
        </div>
      </header>

      {/* 뒤로가기 */}
      <div className="pt-20 pb-4 px-4 max-w-6xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-emerald-400 transition-colors border border-gray-700 hover:border-emerald-500 px-5 py-3 rounded-xl text-base font-medium"
        >
          ← 메인으로 돌아가기
        </Link>
      </div>

      {/* 히어로 */}
      <section className="py-16 px-4 max-w-6xl mx-auto text-center">
        <div className="inline-block bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
          🏆 피스웍스 독자 개발 커리큘럼
        </div>
        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
          사장님 전담
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-purple-400">
            8단계 성장 코칭
          </span>
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
          뇌과학 · 행동경제학 · 스토아 철학을 소상공인의 언어로 번역한
          <br />
          <strong className="text-white">
            피스웍스만의 검증된 비즈니스 성장 시스템
          </strong>
          입니다
        </p>

        {/* 수치 카드 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-12">
          {[
            { label: "커리큘럼 단계", value: "8단계" },
            { label: "총 진행 기간", value: "40주" },
            { label: "월 코칭 비용", value: "50만원" },
            { label: "상담 경력", value: "100명+" },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-gray-900 border border-gray-700 rounded-xl p-4"
            >
              <div className="text-2xl font-black text-emerald-400">
                {item.value}
              </div>
              <div className="text-sm text-gray-400 mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 8단계 로드맵 */}
      <section className="py-8 px-4 max-w-5xl mx-auto">
        <h2 className="text-3xl font-black text-center mb-4">
          8단계 비즈니스 연금술 로드맵
        </h2>
        <p className="text-center text-gray-400 mb-12">
          각 단계를 클릭하면 자세한 내용을 볼 수 있어요
        </p>

        <div className="space-y-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className="border border-gray-700 rounded-2xl overflow-hidden hover:border-gray-500 transition-all cursor-pointer"
              onClick={() => setOpenStep(openStep === index ? null : index)}
            >
              {/* 스텝 헤더 */}
              <div className="flex items-center gap-4 p-5 bg-gray-900/50">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center font-black text-lg shrink-0`}
                >
                  {step.number}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-white">{step.title}</h3>
                  <p className="text-sm text-gray-400 mt-0.5">
                    {step.subtitle}
                  </p>
                </div>
                <div className="text-gray-500 text-xl shrink-0">
                  {openStep === index ? "▲" : "▼"}
                </div>
              </div>

              {/* 스텝 상세 */}
              {openStep === index && (
                <div className="px-5 pb-5 pt-2 bg-gray-900/20 border-t border-gray-800">
                  <ul className="space-y-3">
                    {step.points.map((point, pi) => (
                      <li
                        key={pi}
                        className="flex items-start gap-3 text-gray-300"
                      >
                        <span
                          className={`mt-1 w-2 h-2 rounded-full bg-gradient-to-br ${step.color} shrink-0`}
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 가격 & CTA */}
      <section className="py-20 px-4 max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-emerald-900/40 to-purple-900/40 border border-emerald-500/30 rounded-3xl p-10 text-center">
          <h2 className="text-3xl font-black mb-4">
            이 모든 과정을 함께 걷는
            <br />
            <span className="text-emerald-400">전담 경영 코치</span>
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            단순 강의가 아니라, 사장님의 사업을 함께 기획하는 러닝메이트입니다
          </p>
          <div className="text-5xl font-black text-white mb-2">월 50만원</div>
          <div className="text-gray-400 mb-10">
            1:1 전담 코칭 · 매주 줌 미팅 · 인사이트 레터 제공
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#contact"
              className="bg-emerald-500 hover:bg-emerald-400 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors"
            >
              무료 진단 신청하기
            </Link>
            <Link
              href="/"
              className="border border-gray-600 hover:border-emerald-500 text-gray-300 hover:text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors"
            >
              메인으로 돌아가기
            </Link>
          </div>
        </div>
      </section>

      {/* 다른 서비스 */}
      <section className="py-16 px-4 max-w-6xl mx-auto border-t border-gray-800">
        <h2 className="text-2xl font-black text-center mb-8 text-gray-300">
          다른 서비스도 둘러보세요
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {otherServices.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="bg-gray-900 border border-gray-700 hover:border-emerald-500 rounded-xl p-5 text-center transition-all hover:bg-gray-800 group"
            >
              <div className="text-3xl mb-2">{service.icon}</div>
              <div className="font-medium text-gray-300 group-hover:text-white transition-colors text-sm">
                {service.title}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 푸터 */}
      <footer className="py-8 px-4 border-t border-gray-800 text-center text-gray-500 text-sm">
        <p>© 2024 Peaceworks. All rights reserved.</p>
        <p className="mt-1">대전 · 010-0000-0000</p>
      </footer>

      {/* 카카오톡 고정 버튼 */}
      <a
        href="https://open.kakao.com/o/your-kakao-link"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-yellow-400 text-gray-900 w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-lg hover:bg-yellow-300 transition-colors z-50"
        title="카카오톡 상담"
      >
        💬
      </a>
    </div>
  );
}
