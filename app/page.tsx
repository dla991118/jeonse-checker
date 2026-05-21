"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Home,
  FileText,
  Bell,
  User,
  Search,
  ChevronRight,
  AlertTriangle,
  CheckCircle2,
  Clock,
  MapPin,
  Building2,
  Wallet,
  Camera,
  Upload,
  Bot,
  Lock,
  CalendarDays,
  MessageCircle,
  Globe2,
  X,
  Plus,
} from "lucide-react";

const properties = [
  {
    id: 1,
    name: "관악구 대학동 00빌라 302호",
    type: "다가구 · 원룸",
    deposit: "1억 8,000만원",
    score: 72,
    status: "주의",
    alerts: 2,
    updated: "방금 전",
  },
  {
    id: 2,
    name: "마포구 합정동 00하우스 501호",
    type: "오피스텔",
    deposit: "2억 4,000만원",
    score: 88,
    status: "안전",
    alerts: 0,
    updated: "오늘 10:20",
  },
];

const checklist = [
  { label: "등기부등본 확인", done: true },
  { label: "선순위 권리 확인", done: true },
  { label: "보증보험 가입 가능성 확인", done: false },
  { label: "계약서 특약 검토", done: false },
  { label: "전입신고·확정일자 일정 등록", done: false },
];

const alerts = [
  { level: "주의", title: "선순위 보증금 확인 필요", desc: "다가구 주택은 다른 세입자의 보증금 규모 확인이 중요합니다.", time: "3분 전" },
  { level: "위험", title: "보증보험 가입 조건 재확인", desc: "보증금과 추정 시세 비율이 높아 추가 확인이 필요합니다.", time: "12분 전" },
  { level: "안내", title: "계약서 특약 추천", desc: "잔금 전 권리 변동 발생 시 계약 해제 특약을 추가하세요.", time: "오늘" },
];

const tabs = [
  { key: "home", label: "홈", icon: Home },
  { key: "scan", label: "진단", icon: Search },
  { key: "docs", label: "계약서", icon: FileText },
  { key: "monitor", label: "알림", icon: Bell },
  { key: "mypage", label: "MY", icon: User },
];

function scoreStyle(score: number) {
  if (score >= 80) return "bg-blue-50 text-blue-700 ring-blue-100";
  if (score >= 60) return "bg-amber-50 text-amber-700 ring-amber-100";
  return "bg-red-50 text-red-700 ring-red-100";
}

function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [selected, setSelected] = useState(properties[0]);
  const [address, setAddress] = useState("서울시 관악구 대학동 00빌라 302호");
  const [deposit, setDeposit] = useState("18000");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");

  async function searchRealProperties() {
    setIsSearching(true);
    setSearchError("");
    try {
      const response = await fetch(`/api/properties?keyword=${encodeURIComponent(address)}&deposit=${encodeURIComponent(deposit)}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data?.message || "검색에 실패했습니다.");
      setSearchResults(data.items || []);
    } catch (error: any) {
      setSearchError(error.message || "검색 중 오류가 발생했습니다.");
      setSearchResults([
        { name: "관악구 대학동 다가구", type: "단독/다가구", deposit: "18,000", monthlyRent: "0", area: "29.7", floor: "3", date: "2026.05", risk: "주의" },
        { name: "관악구 봉천동 연립", type: "연립/다세대", deposit: "22,000", monthlyRent: "0", area: "42.1", floor: "4", date: "2026.05", risk: "주의" },
        { name: "마포구 합정동 오피스텔", type: "오피스텔", deposit: "24,000", monthlyRent: "0", area: "31.4", floor: "8", date: "2026.05", risk: "안전" },
      ]);
    } finally {
      setIsSearching(false);
    }
  }

  const score = useMemo(() => {
    const amount = Number(deposit || 0);
    if (amount >= 30000) return 48;
    if (amount >= 22000) return 61;
    if (address.includes("빌라") || address.includes("다가구")) return 72;
    return 84;
  }, [address, deposit]);

  const status = score >= 80 ? "안전" : score >= 60 ? "주의" : "위험";
  const progress = Math.round((checklist.filter((item) => item.done).length / checklist.length) * 100);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-950">
      <div className="mx-auto flex min-h-screen max-w-md flex-col bg-white shadow-2xl md:my-6 md:min-h-[900px] md:overflow-hidden md:rounded-[2.5rem]">
        <header className="sticky top-0 z-30 bg-white/90 px-5 pb-3 pt-5 backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-blue-600">전세사기 예방 AI</p>
              <h1 className="text-2xl font-black">전세체커</h1>
            </div>
            <button className="relative rounded-2xl bg-blue-50 p-3 text-blue-700">
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-5 pb-28">
          {activeTab === "home" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <section className="rounded-[2rem] bg-gradient-to-br from-blue-600 to-sky-400 p-5 text-white shadow-lg shadow-blue-200">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-blue-100">현재 확인 중인 매물</p>
                    <h2 className="mt-2 text-xl font-black leading-snug">{selected.name}</h2>
                    <p className="mt-2 flex items-center gap-1 text-sm text-blue-50"><MapPin className="h-4 w-4" /> {selected.type}</p>
                  </div>
                  <ShieldCheck className="h-9 w-9" />
                </div>
                <div className="mt-6 rounded-3xl bg-white/15 p-4 backdrop-blur">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-blue-100">AI 안전 점수</p>
                      <p className="text-4xl font-black">{selected.score}</p>
                    </div>
                    <span className="rounded-full bg-white px-4 py-2 text-sm font-black text-blue-700">{selected.status}</span>
                  </div>
                  <div className="mt-4 h-2 rounded-full bg-white/20">
                    <div className="h-2 rounded-full bg-white" style={{ width: `${selected.score}%` }} />
                  </div>
                </div>
              </section>

              <section className="grid grid-cols-3 gap-3">
                <button onClick={() => setActiveTab("scan")} className="rounded-3xl bg-blue-50 p-4 text-left text-blue-700">
                  <Search className="h-6 w-6" />
                  <p className="mt-3 text-sm font-black">새 매물<br />진단</p>
                </button>
                <button onClick={() => setActiveTab("docs")} className="rounded-3xl bg-blue-50 p-4 text-left text-blue-700">
                  <FileText className="h-6 w-6" />
                  <p className="mt-3 text-sm font-black">계약서<br />분석</p>
                </button>
                <button onClick={() => setActiveTab("monitor")} className="rounded-3xl bg-blue-50 p-4 text-left text-blue-700">
                  <Bell className="h-6 w-6" />
                  <p className="mt-3 text-sm font-black">실시간<br />알림</p>
                </button>
              </section>

              <section className="rounded-[2rem] border border-blue-100 p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-black">계약 준비 진행률</h3>
                  <span className="font-black text-blue-600">{progress}%</span>
                </div>
                <div className="mt-4 h-2 rounded-full bg-slate-100">
                  <div className="h-2 rounded-full bg-blue-600" style={{ width: `${progress}%` }} />
                </div>
                <div className="mt-4 space-y-3">
                  {checklist.map((item) => (
                    <div key={item.label} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                      <span className="text-sm font-semibold">{item.label}</span>
                      {item.done ? <CheckCircle2 className="h-5 w-5 text-blue-600" /> : <Clock className="h-5 w-5 text-slate-400" />}
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-lg font-black">내 매물</h3>
                  <button className="flex items-center gap-1 text-sm font-bold text-blue-600"><Plus className="h-4 w-4" /> 추가</button>
                </div>
                <div className="space-y-3">
                  {properties.map((item) => (
                    <button key={item.id} onClick={() => setSelected(item)} className="w-full rounded-3xl border border-slate-100 bg-white p-4 text-left shadow-sm">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-black">{item.name}</p>
                          <p className="mt-1 text-sm text-slate-500">{item.type} · {item.deposit}</p>
                        </div>
                        <span className={`rounded-full px-3 py-1 text-xs font-black ring-1 ${scoreStyle(item.score)}`}>{item.score}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === "scan" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <section className="rounded-[2rem] bg-blue-600 p-5 text-white">
                <h2 className="text-2xl font-black">매물 위험 진단</h2>
                <p className="mt-2 text-sm text-blue-100">주소와 보증금을 입력하면 AI가 전세 위험을 분석합니다.</p>
              </section>

              <section className="space-y-4 rounded-[2rem] border border-blue-100 p-5">
                <div>
                  <label className="text-sm font-black text-slate-700">매물 주소</label>
                  <div className="mt-2 flex items-center gap-2 rounded-2xl bg-slate-50 px-4 py-3">
                    <Search className="h-5 w-5 text-blue-600" />
                    <input value={address} onChange={(e) => setAddress(e.target.value)} className="w-full bg-transparent text-sm outline-none" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-black text-slate-700">보증금</label>
                  <div className="mt-2 flex items-center gap-2 rounded-2xl bg-slate-50 px-4 py-3">
                    <Wallet className="h-5 w-5 text-blue-600" />
                    <input value={deposit} onChange={(e) => setDeposit(e.target.value)} className="w-full bg-transparent text-sm outline-none" />
                    <span className="text-sm font-bold text-slate-500">만원</span>
                  </div>
                </div>
                <button onClick={searchRealProperties} className="w-full rounded-2xl bg-blue-600 py-4 font-black text-white">{isSearching ? "실거래 데이터 검색 중..." : "실제 매물/실거래 검색하기"}</button>
                {searchError && <p className="rounded-2xl bg-amber-50 p-3 text-xs font-bold text-amber-700">{searchError} 현재는 샘플 결과를 표시합니다. API 키 연결 후 실제 데이터가 표시됩니다.</p>}
              </section>

              {searchResults.length > 0 && (
                <section className="space-y-3">
                  <h3 className="text-lg font-black">검색 결과</h3>
                  {searchResults.map((item, index) => (
                    <button key={index} onClick={() => { setAddress(item.name); setDeposit(String(item.deposit).replace(/,/g, "")); }} className="w-full rounded-3xl border border-slate-100 bg-white p-4 text-left shadow-sm">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-black">{item.name}</p>
                          <p className="mt-1 text-sm text-slate-500">{item.type} · 전세 {item.deposit}만원 · 월세 {item.monthlyRent || 0}만원</p>
                          <p className="mt-1 text-xs text-slate-400">면적 {item.area || "-"}㎡ · 층 {item.floor || "-"} · 계약 {item.date || "-"}</p>
                        </div>
                        <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-black ${item.risk === "위험" ? "bg-red-50 text-red-600" : item.risk === "주의" ? "bg-amber-50 text-amber-600" : "bg-blue-50 text-blue-700"}`}>{item.risk || "분석"}</span>
                      </div>
                    </button>
                  ))}
                </section>
              )}

              <section className="rounded-[2rem] bg-slate-950 p-5 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">진단 결과</p>
                    <h3 className="mt-1 text-3xl font-black">{score}점 · {status}</h3>
                  </div>
                  <ShieldCheck className="h-10 w-10 text-sky-300" />
                </div>
                <div className="mt-5 h-2 rounded-full bg-white/10">
                  <div className="h-2 rounded-full bg-sky-300" style={{ width: `${score}%` }} />
                </div>
                <div className="mt-5 grid gap-3">
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="font-black">권리관계</p>
                    <p className="mt-1 text-sm text-slate-300">등기부등본과 선순위 권리 확인이 필요합니다.</p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="font-black">시세 대비 보증금</p>
                    <p className="mt-1 text-sm text-slate-300">보증금이 높을수록 깡통전세 위험이 커집니다.</p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="font-black">추천 행동</p>
                    <p className="mt-1 text-sm text-slate-300">계약 전 보증보험 가능 여부와 특약 문구를 반드시 확인하세요.</p>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === "docs" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <section className="rounded-[2rem] bg-blue-50 p-5">
                <FileText className="h-8 w-8 text-blue-600" />
                <h2 className="mt-3 text-2xl font-black">계약서 AI 분석</h2>
                <p className="mt-2 text-sm text-slate-600">계약서를 업로드하면 위험 조항, 누락 특약, 임차인에게 불리한 문구를 찾아줍니다.</p>
              </section>

              <section className="grid grid-cols-2 gap-3">
                <button className="rounded-3xl border-2 border-dashed border-blue-200 p-5 text-blue-700">
                  <Upload className="mx-auto h-8 w-8" />
                  <p className="mt-3 text-sm font-black">PDF 업로드</p>
                </button>
                <button className="rounded-3xl border-2 border-dashed border-blue-200 p-5 text-blue-700">
                  <Camera className="mx-auto h-8 w-8" />
                  <p className="mt-3 text-sm font-black">사진 촬영</p>
                </button>
              </section>

              <section className="rounded-[2rem] border border-slate-100 p-5">
                <h3 className="font-black">추천 특약</h3>
                <div className="mt-4 space-y-3">
                  {["잔금 전 등기부상 권리 변동 발생 시 계약 해제", "보증보험 가입 불가 시 계약금 전액 반환", "임대인의 세금 체납 확인 및 고지 의무", "불법 건축물 확인 시 계약 무효"].map((item) => (
                    <div key={item} className="rounded-2xl bg-slate-50 p-4">
                      <p className="text-sm font-bold">{item}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-[2rem] bg-slate-950 p-5 text-white">
                <div className="flex items-center gap-3">
                  <Bot className="h-8 w-8 text-sky-300" />
                  <div>
                    <h3 className="font-black">AI 계약서 코파일럿</h3>
                    <p className="text-sm text-slate-400">궁금한 계약 조항을 쉽게 설명해드려요.</p>
                  </div>
                </div>
                <button className="mt-5 w-full rounded-2xl bg-white py-4 font-black text-slate-950">AI에게 질문하기</button>
              </section>
            </motion.div>
          )}

          {activeTab === "monitor" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <section className="rounded-[2rem] bg-blue-600 p-5 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-black">실시간 모니터링</h2>
                    <p className="mt-2 text-sm text-blue-100">계약 전후 등기 변동과 위험 신호를 확인합니다.</p>
                  </div>
                  <Bell className="h-9 w-9" />
                </div>
              </section>

              <section className="grid grid-cols-2 gap-3">
                <div className="rounded-3xl bg-blue-50 p-4">
                  <Building2 className="h-6 w-6 text-blue-600" />
                  <p className="mt-3 text-2xl font-black">2건</p>
                  <p className="text-sm text-slate-600">확인 필요</p>
                </div>
                <div className="rounded-3xl bg-blue-50 p-4">
                  <CalendarDays className="h-6 w-6 text-blue-600" />
                  <p className="mt-3 text-2xl font-black">D-7</p>
                  <p className="text-sm text-slate-600">잔금 예정일</p>
                </div>
              </section>

              <section className="space-y-3">
                {alerts.map((item) => (
                  <div key={item.title} className="rounded-3xl border border-slate-100 p-4 shadow-sm">
                    <div className="flex items-start gap-3">
                      <div className={`rounded-2xl p-2 ${item.level === "위험" ? "bg-red-50 text-red-600" : item.level === "주의" ? "bg-amber-50 text-amber-600" : "bg-blue-50 text-blue-600"}`}>
                        <AlertTriangle className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-black">{item.title}</h3>
                          <span className="text-xs text-slate-400">{item.time}</span>
                        </div>
                        <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </section>
            </motion.div>
          )}

          {activeTab === "mypage" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <section className="rounded-[2rem] bg-slate-950 p-5 text-white">
                <div className="flex items-center gap-4">
                  <div className="rounded-full bg-blue-500 p-4"><User className="h-8 w-8" /></div>
                  <div>
                    <h2 className="text-xl font-black">임혁수님</h2>
                    <p className="text-sm text-slate-400">Premium 이용 중</p>
                  </div>
                </div>
              </section>

              <section className="rounded-[2rem] border border-slate-100 p-5">
                <h3 className="font-black">내 구독</h3>
                <div className="mt-4 rounded-3xl bg-blue-50 p-4">
                  <p className="text-sm text-blue-700">Premium</p>
                  <p className="mt-1 text-2xl font-black text-blue-700">월 4,900원</p>
                  <p className="mt-2 text-sm text-slate-600">AI 계약서 분석과 실시간 모니터링을 이용할 수 있어요.</p>
                </div>
              </section>

              <section className="space-y-3">
                {[
                  { icon: Lock, label: "개인정보 및 보안" },
                  { icon: Globe2, label: "언어 설정" },
                  { icon: MessageCircle, label: "고객센터" },
                  { icon: FileText, label: "이용약관 및 고지사항" },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <button key={item.label} className="flex w-full items-center justify-between rounded-2xl bg-slate-50 px-4 py-4">
                      <span className="flex items-center gap-3 font-bold">
                        <Icon className="h-5 w-5 text-blue-600" />
                        {item.label}
                       </span>
                       <ChevronRight className="h-5 w-5 text-slate-400" />
                     </button>
                   );
                 })}
              </section>
            </motion.div>
          )}
        </main>

        <nav className="fixed bottom-0 left-1/2 z-40 grid w-full max-w-md -translate-x-1/2 grid-cols-5 border-t border-slate-100 bg-white px-2 pb-4 pt-2 md:bottom-6 md:rounded-b-[2.5rem]">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`flex flex-col items-center gap-1 rounded-2xl py-2 text-xs font-black ${active ? "bg-blue-50 text-blue-700" : "text-slate-400"}`}>
                <Icon className="h-5 w-5" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export default App;
