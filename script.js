// Initialize Lucide icons after the page loads.
if (window.lucide) {
  window.lucide.createIcons({
    attrs: {
      "stroke-width": 1.6
    }
  });
}

// Print the A4 CV to PDF using the browser print dialog.
document.getElementById("downloadPdf").addEventListener("click", () => {
  window.print();
});

// Optional light/dark preview mode. PDF printing always uses the white theme.
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("cv-theme");

if (savedTheme === "dark") {
  document.documentElement.dataset.theme = "dark";
  updateThemeIcon("sun");
}

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  if (isDark) {
    delete document.documentElement.dataset.theme;
    localStorage.setItem("cv-theme", "light");
    updateThemeIcon("moon");
  } else {
    document.documentElement.dataset.theme = "dark";
    localStorage.setItem("cv-theme", "dark");
    updateThemeIcon("sun");
  }
});

function updateThemeIcon(iconName) {
  themeToggle.innerHTML = `<i data-lucide="${iconName}"></i>`;
  if (window.lucide) {
    window.lucide.createIcons({
      attrs: { "stroke-width": 1.6 }
    });
  }
}

const translations = {
  mn: {
    title: "Гансүх Гантулга | Банк ба Комплаенс",
    download: "PDF татах",
    location: "Улаанбаатар, Монгол",
    email: "И-мэйл",
    phone: "Утас",
    linkedin: "LinkedIn",
    linkedinPlaceholder: "LinkedIn холбоосоо нэмнэ үү",
    technical: "Техникийн ур чадвар",
    advanced: "Сайн",
    intermediate: "Дунд",
    languages: "Хэлний мэдлэг",
    mongolian: "Монгол",
    native: "Төрөлх",
    english: "Англи",
    education: "Боловсрол",
    bachelor: "Бакалаврын зэрэг",
    finance: "Санхүүгийн менежмент",
    university: "Отгон-Тэнгэр их сургууль",
    cv: "Намтар",
    subtitle: "Банк · Санхүү · Комплаенс",
    summary: "Мэргэжлийн товч танилцуулга",
    summaryP1: "Дижитал банкны үйл ажиллагаа, системийн сайжруулалт, бизнесийн шаардлага судалгаа, программ хангамжийн тест, үйл ажиллагааны хяналт болон өгөгдлийн сангийн дүн шинжилгээний практик туршлагатай банкны мэргэжилтэн. Санхүүгийн менежментийн бакалаврын зэргтэй бөгөөд аналитик сэтгэлгээ, банкны бүтээгдэхүүн, харилцагчийн бүртгэл, гүйлгээний эрх, эрхийн зохицуулалтын талаар практик ойлголттой.",
    summaryP2: "Банкны комплаенс, санхүүгийн гэмт хэргээс урьдчилан сэргийлэх, эрсдэлийн удирдлага, AML/CFT, KYC/CDD, санкцын хяналт болон сэжигтэй гүйлгээг илрүүлэх чиглэлээр мэргэжлээ цааш хөгжүүлэхийг зорьж байна.",
    experience: "Ажлын туршлага",
    role: "Дижитал банкны үйл ажиллагаа ба хөгжүүлэлт",
    present: "2022 оны 8 сар — Одоог хүртэл",
    responsibilityTitle: "Үндсэн үүрэг",
    responsibilities: [
      "Дижитал банкны үйл ажиллагаа, системийн тасралтгүй сайжруулалтыг дэмжих.",
      "Бизнесийн шаардлагыг шинжилж, системийн шаардлагын тодорхойлолтод хувь нэмэр оруулах.",
      "Дижитал банкны бүтээгдэхүүн, харилцагчийн бүртгэл, үйлчилгээний урсгалыг судлах.",
      "Харилцагчийн бүртгэл, гүйлгээний зөвшөөрөл, ашиглах эрхийн зохицуулалтыг судлах.",
      "Oracle SQL асуулга бичиж, үйл ажиллагааны өгөгдлийн сангийн мэдээллийг шинжлэх.",
      "Програм хангамжийн тест, чанарын баталгаажуулалт, UAT болон нэвтрүүлэлтийн ажиллагаанд оролцох.",
      "Системийн үйл ажиллагааг хянах, асуудал шалгах, баримт бичиг боловсруулах.",
      "Бизнес, техникийн багуудтай хамтран үйл ажиллагааны асуудлыг шийдвэрлэх."
    ],
    competencies: "Гол ур чадвар",
    compliance: "Комплаенс & Судалж буй мэдлэг",
    objective: "Карьерын зорилго",
    objectiveText: "Банкны үйл ажиллагааны туршлага, аналитик чадвар, өгөгдлийн сангийн мэдлэгээ ашиглан AML/CFT хяналт, санхүүгийн гэмт хэргээс урьдчилан сэргийлэх, харилцагчийг зохих ёсоор таньж мэдэх, санкцын хяналт болон банкны дотоод комплаенсийг сайжруулах чиглэлээр амжилттай, тогтвортой карьераа байгуулна.",
    theme: "Өнгө солих"
  },
  en: {
    title: "Gansukh Gantulga | Banking & Compliance",
    download: "Download PDF",
    location: "Ulaanbaatar, Mongolia",
    email: "Email",
    phone: "Phone",
    linkedin: "LinkedIn",
    linkedinPlaceholder: "Add your LinkedIn URL",
    technical: "Technical Skills",
    advanced: "Advanced",
    intermediate: "Intermediate",
    languages: "Languages",
    mongolian: "Mongolian",
    native: "Native",
    english: "English",
    education: "Education",
    bachelor: "Bachelor's Degree",
    finance: "Financial Management",
    university: "Otgon-Tenger University",
    cv: "Curriculum Vitae",
    subtitle: "Banking · Financial Services · Compliance",
    summary: "Professional Summary",
    summaryP1: "Banking professional with practical experience in digital banking operations, system improvement, business requirements analysis, software testing, operational controls, and database analysis. Holds a Bachelor's degree in Financial Management and brings analytical thinking and a strong understanding of banking products, customer onboarding, transaction authorization, and access control processes.",
    summaryP2: "Seeking to develop a professional career in banking compliance, financial crime prevention, risk management, AML/CFT, KYC/CDD, sanctions screening, and suspicious transaction monitoring.",
    experience: "Professional Experience",
    role: "Digital Banking Operations & Development",
    present: "August 2022 — Present",
    responsibilities: [
      "Support digital banking operations and continuous system improvement.",
      "Analyze business requirements and contribute to system requirement definitions.",
      "Review digital banking products, customer onboarding, and service processes.",
      "Analyze customer registration, transaction authorization, and access control.",
      "Write Oracle SQL queries and analyze operational database information.",
      "Participate in software testing, quality assurance, UAT, and release activities.",
      "Monitor systems, investigate operational issues, and prepare documentation.",
      "Collaborate with business and technical departments to resolve operational issues."
    ],
    competencies: "Key Competencies",
    compliance: "Compliance & Learning Knowledge",
    objective: "Career Objective",
    objectiveText: "To build a long-term career in banking compliance and risk management by applying banking operations experience, analytical skills, and database knowledge to AML/CFT controls, financial crime prevention, customer due diligence, sanctions screening, and operational compliance improvement.",
    theme: "Toggle theme"
  },
  ko: {
    title: "간수흐 간툴가 | 뱅킹 및 컴플라이언스",
    download: "PDF 다운로드",
    location: "울란바토르, 몽골",
    email: "이메일",
    phone: "전화",
    linkedin: "링크드인",
    linkedinPlaceholder: "LinkedIn URL 추가",
    technical: "기술 역량",
    advanced: "상급",
    intermediate: "중급",
    languages: "언어",
    mongolian: "몽골어",
    native: "모국어",
    english: "영어",
    education: "학력",
    bachelor: "학사 학위",
    finance: "재무관리",
    university: "오트곤텐게르 대학교",
    cv: "이력서",
    subtitle: "은행 · 금융 서비스 · 컴플라이언스",
    summary: "프로필 요약",
    summaryP1: "디지털 뱅킹 운영, 시스템 개선, 업무 요구사항 분석, 소프트웨어 테스트, 운영 통제 및 데이터베이스 분석 실무 경험을 갖춘 은행 전문가입니다. 재무관리 학사 학위를 보유하고 있으며 분석적 사고와 은행 상품, 고객 온보딩, 거래 권한 및 접근 통제 프로세스에 대한 실무적 이해를 갖추고 있습니다.",
    summaryP2: "은행 컴플라이언스, 금융 범죄 예방, 리스크 관리, AML/CFT, KYC/CDD, 제재 심사 및 의심 거래 모니터링 분야에서 전문성을 지속적으로 개발하고자 합니다.",
    experience: "경력",
    role: "디지털 뱅킹 운영 및 개발",
    present: "2022년 8월 — 현재",
    responsibilities: [
      "디지털 뱅킹 운영 및 시스템 지속 개선 업무를 지원합니다.",
      "업무 요구사항을 분석하고 시스템 요구사항 정의에 기여합니다.",
      "디지털 뱅킹 상품, 고객 온보딩 및 서비스 프로세스를 검토합니다.",
      "고객 등록, 거래 승인 및 접근 통제 프로세스를 분석합니다.",
      "Oracle SQL 쿼리를 작성하고 운영 데이터베이스 정보를 분석합니다.",
      "소프트웨어 테스트, 품질 보증, UAT 및 배포 활동에 참여합니다.",
      "시스템을 모니터링하고 운영 이슈를 조사하며 문서를 작성합니다.",
      "업무 부서 및 기술 부서와 협력하여 운영 이슈를 해결합니다."
    ],
    competencies: "핵심 역량",
    compliance: "컴플라이언스 및 학습 지식",
    objective: "커리어 목표",
    objectiveText: "은행 운영 경험, 분석 역량 및 데이터베이스 지식을 활용하여 AML/CFT 통제, 금융 범죄 예방, 고객 실사, 제재 심사 및 운영 컴플라이언스 개선 분야에서 장기적인 은행 컴플라이언스 및 리스크 관리 커리어를 구축하고자 합니다.",
    theme: "테마 변경"
  }
};

function applyLanguage(language) {
  const text = translations[language];
  if (!text) return;

  document.documentElement.lang = language;
  document.title = text.title;
  document.getElementById("downloadPdf").lastChild.textContent = ` ${text.download}`;
  document.querySelector(".cv-header p").textContent = text.cv;
  document.querySelector(".cv-header span").textContent = text.subtitle;

  const sidebarLabels = document.querySelectorAll(".sidebar-section h2");
  sidebarLabels[0].textContent = text.email === "Email" ? "Contact" : (text.email === "이메일" ? "연락처" : "Холбоо барих");
  sidebarLabels[1].textContent = text.technical;
  sidebarLabels[2].textContent = text.languages;
  sidebarLabels[3].textContent = text.education;

  document.querySelectorAll(".contact-list small")[0].textContent = language === "mn" ? "Байршил" : language === "ko" ? "위치" : "Location";
  document.querySelectorAll(".contact-list small")[1].textContent = text.email;
  document.querySelectorAll(".contact-list small")[2].textContent = text.phone;
  document.querySelectorAll(".contact-list small")[3].textContent = text.linkedin;
  document.querySelectorAll(".contact-list small")[4].textContent = "GitHub";
  document.querySelectorAll(".contact-list li")[0].querySelector("span").lastChild.textContent = text.location;
  document.querySelectorAll(".contact-list a")[2].querySelector("small").nextSibling.textContent = text.linkedinPlaceholder;
  document.querySelector(".profile .title").textContent = language === "mn"
    ? "Дижитал банк & Комплаенс мэргэжилтэн"
    : language === "ko"
      ? "디지털 뱅킹 및 컴플라이언스 전문가"
      : "Digital Banking & Compliance Professional";

  document.querySelectorAll(".skill small").forEach((item) => {
    if (item.textContent === "Advanced" || item.textContent === "Advanced" || item.textContent === "상급" || item.textContent === "Сайн") {
      item.textContent = item.closest(".skill").querySelector("span").textContent === "Software Testing" ? text.intermediate : text.advanced;
    }
  });
  document.querySelectorAll(".language-list small")[0].textContent = text.native;
  document.querySelectorAll(".language-list small")[1].textContent = text.intermediate;
  document.querySelectorAll(".language-list div span")[0].textContent = text.mongolian;
  document.querySelectorAll(".language-list div span")[1].textContent = text.english;

  document.querySelector(".education-mini strong").textContent = text.bachelor;
  document.querySelector(".education-mini p").textContent = text.finance;
  document.querySelector(".education-mini small").textContent = text.university;

  const sectionTitles = document.querySelectorAll(".section-heading h2");
  sectionTitles[0].textContent = text.summary;
  sectionTitles[1].textContent = text.experience;
  sectionTitles[2].textContent = text.competencies;
  sectionTitles[3].textContent = text.compliance === "Комплаенсийн мэдлэг" ? "Комплаенс & Судалж буй мэдлэг" : text.compliance;
  sectionTitles[4].textContent = text.objective;

  const summaryParagraphs = document.querySelectorAll(".summary-section > p");
  summaryParagraphs[0].textContent = text.summaryP1;
  summaryParagraphs[1].textContent = text.summaryP2;
  document.querySelector(".experience-top h3").textContent = text.role;
  document.querySelector(".experience-top time").textContent = text.present;

  document.querySelectorAll(".responsibility-list li").forEach((item, index) => {
    item.textContent = text.responsibilities[index];
  });
  document.querySelector(".objective-section p").textContent = text.objectiveText;

  const competencyCards = language === "mn"
    ? [
        ["Банк ба санхүүгийн үйлчилгээ", ["Банкны үйл ажиллагаа", "Дижитал банкны процесс", "Санхүүгийн бүтээгдэхүүний мэдлэг", "Харилцагчийн бүртгэл", "Дансны удирдлага"]],
        ["Техникийн ба аналитик ур чадвар", ["Oracle SQL ба өгөгдлийн сангийн шинжилгээ", "API тест", "Системийн интеграцийн тест", "Hүлээн авах тест (UAT)", "Бизнесийн шаардлага шинжилгээ", "Үндсэн шалтгааны шинжилгээ"]],
        ["Эрсдэл ба комплаенс", ["Үйл ажиллагааны эрсдэл тодорхойлох", "Дотоод хяналтын ойлголт", "Гүйлгээний зөвшөөрлийн хяналт", "Харилцагчийг таньж мэдэх (CDD)", "Харилцагчийг таних (KYC)", "Мөнгө угаалт & терроризмыг санхүүжүүлэх (AML/CFT)"]],
        ["Мэргэжлийн ур чадвар", ["Аналитик сэтгэлгээ", "Асуудал шийдвэрлэх", "Шүүмжлэлтэй сэтгэлгээ", "Нарийвчлалд анхаарах", "Олон хэлтэст хамтран ажиллах", "Техникийн баримтжуулалт", "Процессийн сайжруулалт"]]
      ]
    : language === "ko"
      ? [
        ["은행 및 금융 서비스", ["은행 업무", "디지털 뱅킹 프로세스", "금융 상품 지식", "고객 온보딩", "계좌 관리"]],
        ["기술 및 분석 역량", ["Oracle SQL 및 데이터베이스 분석", "API 테스트", "시스템 통합 테스트", "사용자 승인 테스트(UAT)", "비즈니스 요구사항 분석", "근본 원인 분석"]],
        ["리스크 및 컴플라이언스", ["운영 리스크 식별", "내부 통제 이해", "거래 승인 통제", "고객 실사(CDD)", "고객 신원 확인(KYC)", "자금세탁방지 및 테러자금조달방지(AML/CFT)"]],
        ["전문 역량", ["분석적 사고", "문제 해결", "비판적 사고", "세부 사항 주의", "부서 간 협업", "기술 문서 작성", "프로세스 개선"]]
      ]
      : [
        ["Banking & Financial Services", ["Banking Operations", "Digital Banking Processes", "Financial Product Knowledge", "Customer Onboarding", "Account Management"]],
        ["Technical & Analytical Skills", ["Oracle SQL & Database Analysis", "API Testing", "System Integration Testing", "User Acceptance Testing (UAT)", "Business Requirements Analysis", "Root Cause Analysis"]],
        ["Risk & Compliance", ["Operational Risk Identification", "Internal Control Awareness", "Transaction Authorization Controls", "Customer Due Diligence (CDD)", "Know Your Customer (KYC)", "Anti-Money Laundering (AML/CFT)"]],
        ["Professional Skills", ["Analytical Thinking", "Problem-Solving", "Critical Thinking", "Attention to Detail", "Cross-functional Collaboration", "Technical Documentation", "Process Improvement"]]
      ];
  document.querySelectorAll(".competency-card").forEach((card, cardIndex) => {
    card.querySelector("h3").textContent = competencyCards[cardIndex][0];
    card.querySelectorAll("li").forEach((item, itemIndex) => {
      item.textContent = competencyCards[cardIndex][1][itemIndex];
    });
  });

  const complianceLabels = [
    language === "mn" ? "Мөнгө угаахыг хориглох (AML)" : language === "ko" ? "자금세탁방지 (AML)" : "Anti-Money Laundering (AML)",
    language === "mn" ? "Терроризмыг санхүүжүүлэхтэй тэмцэх (CFT)" : language === "ko" ? "테러 자금 조달 방지 (CFT)" : "Countering Terrorism Financing (CFT)",
    language === "mn" ? "Харилцагчийг таних (KYC)" : language === "ko" ? "고객신원확인 (KYC)" : "Know Your Customer (KYC)",
    language === "mn" ? "Зохих ёсоор таних (CDD)" : language === "ko" ? "고객 실사 (CDD)" : "Customer Due Diligence (CDD)",
    language === "mn" ? "Эрсдэлд суурилсан хандлага (RBA)" : language === "ko" ? "위험기반 접근법 (RBA)" : "Risk-Based Approach (RBA)",
    language === "mn" ? "Санкцын хяналт" : language === "ko" ? "금융 제재 심사" : "Financial Sanctions Screening"
  ];
  document.querySelectorAll(".compliance-grid span").forEach((item, index) => item.textContent = complianceLabels[index]);

  themeToggle.setAttribute("aria-label", text.theme);
  localStorage.setItem("cv-language", language);
}

const languageSelect = document.getElementById("languageSelect");
const savedLanguage = localStorage.getItem("cv-language") || "en";
languageSelect.value = savedLanguage;
applyLanguage(savedLanguage);
languageSelect.addEventListener("change", (event) => applyLanguage(event.target.value));
