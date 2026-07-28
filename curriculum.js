/* =========================================================
   교육과정 데이터 (2022 개정 · 중2-2 → 중3 공통 과정)
   -------------------------------------------------------
   window.CURRICULUM.roadmap : 전체 11단원 로드맵
   window.CURRICULUM.days     : 학습 콘텐츠 39일 (하루 = 1개 항목)

   ▶ 각 날짜는 개념(concept/figure/key)과 문제 생성기(gen)를 가집니다.
     gen.easy(r), gen.hard(r) 는 난수함수 r 을 받아
       { q, answer, accept[], answerLabel, answerHint, inputmode, solution }
     를 돌려줍니다. 숫자가 매번 달라지므로 문제은행이 사실상 무한이며,
     틀렸을 때 같은 생성기를 다시 호출하면 '유사 문제'가 만들어집니다.

   ▶ 문제를 더 늘리려면 gen.easy / gen.hard 안에 pick(r, [...]) 로
     유형을 추가하거나, 새 날짜 객체(id 40~)를 배열에 붙이면 됩니다.
   ========================================================= */
(function () {
  "use strict";

  /* ---------- 난수 유틸 ---------- */
  function ri(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }         // a~b 정수
  function pick(r, arr) { return arr[Math.floor(r() * arr.length)]; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
  var TRIPLES = [[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[7,24,25],[20,21,29],[12,16,20],[10,24,26],[9,40,41],[12,35,37],[15,20,25]];

  /* ---------- 문제 빌더 ---------- */
  function N(q, ans, sol) { var a = "" + ans; return { q: q, answer: a, accept: [a], answerLabel: a, answerHint: "숫자를 입력하세요", inputmode: "numeric", solution: sol }; }
  function NC(q, ans, unit, sol) { var a = "" + ans; return { q: q, answer: a, accept: [a, a + unit], answerLabel: a + unit, answerHint: "숫자를 입력하세요 (단위 없이)", inputmode: "numeric", solution: sol }; }
  function DEG(q, ans, sol) { var a = "" + ans; return { q: q, answer: a, accept: [a, a + "도", a + "°"], answerLabel: a + "°", answerHint: "숫자를 입력하세요 (° 없이)", inputmode: "numeric", solution: sol }; }
  function NEG(q, ans, sol) { var a = "" + ans, alt = a.replace("-", "−"); return { q: q, answer: a, accept: [a, alt], answerLabel: alt, answerHint: "숫자 입력 (음수는 - 사용)", inputmode: "text", solution: sol }; }
  function FR(q, n, d, sol) { var g = gcd(n, d); n /= g; d /= g; var s = n + "/" + d; return { q: q, answer: s, accept: [s], answerLabel: s, answerHint: "기약분수로 입력 (예: ▨/▨)", inputmode: "text", solution: sol }; }
  function RATIO(q, a, b, sol) { var g = gcd(a, b); var s = (a / g) + ":" + (b / g); return { q: q, answer: s, accept: [s, s.replace(":", " : "), (a/g)+"대"+(b/g)], answerLabel: s, answerHint: "가장 간단한 자연수 비로 입력", inputmode: "text", solution: sol }; }
  function TXT(q, ans, accept, sol) { return { q: q, answer: ans, accept: accept, answerLabel: ans, answerHint: "", inputmode: "text", solution: sol }; }

  /* 부호 붙은 항 표시용 */
  function pxc(b, c) { var s = "x²"; if (b) s += (b > 0 ? " + " : " − ") + Math.abs(b) + "x"; if (c) s += (c > 0 ? " + " : " − ") + Math.abs(c); return s; }
  function fac(a) { return "(x " + (a >= 0 ? "+ " + a : "− " + (-a)) + ")"; }

  window.CURRICULUM = {

    roadmap: [
      { term: "중2-2", unit: "도형의 성질", topics: ["이등변삼각형","직각삼각형의 합동","삼각형의 외심","삼각형의 내심","평행사변형","평행사변형이 되는 조건","여러 가지 사각형"] },
      { term: "중2-2", unit: "도형의 닮음", topics: ["닮음의 뜻과 성질","삼각형의 닮음조건","평행선과 선분의 비","삼각형의 무게중심","닮음의 활용(넓이·부피 비)"] },
      { term: "중2-2", unit: "피타고라스 정리", topics: ["피타고라스 정리","피타고라스 정리의 활용"] },
      { term: "중2-2", unit: "확률", topics: ["경우의 수","확률의 뜻","확률의 계산"] },
      { term: "중3-1", unit: "제곱근과 실수", topics: ["제곱근의 뜻","무리수와 실수","근호를 포함한 식의 계산"] },
      { term: "중3-1", unit: "다항식의 곱셈과 인수분해", topics: ["곱셈 공식","인수분해","인수분해의 활용"] },
      { term: "중3-1", unit: "이차방정식", topics: ["이차방정식의 풀이","근의 공식","이차방정식의 활용"] },
      { term: "중3-1", unit: "이차함수", topics: ["이차함수의 그래프","그래프의 평행이동","최댓값과 최솟값"] },
      { term: "중3-2", unit: "삼각비", topics: ["삼각비의 뜻","특수한 각의 삼각비","삼각비의 활용"] },
      { term: "중3-2", unit: "원의 성질", topics: ["원과 현","원의 접선","원주각","원과 사각형"] },
      { term: "중3-2", unit: "통계", topics: ["대푯값","산포도(분산·표준편차)","상관관계"] }
    ],

    days: [
      /* ===== 1단원 · 도형의 성질 ===== */
      {
        id: 1, unit: "중2-2 · 도형의 성질", title: "이등변삼각형의 성질",
        intro: "두 변의 길이가 같은 삼각형을 ‘이등변삼각형’이라고 해요. 오늘은 이등변삼각형이 가진 두 가지 중요한 성질을 배웁니다.",
        figure:
          '<svg viewBox="0 0 300 210" width="300" role="img" aria-label="이등변삼각형">' +
          '<polygon points="150,25 55,185 245,185" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2.5"/>' +
          '<line x1="96" y1="98" x2="108" y2="112" stroke="#3b6ef5" stroke-width="2"/>' +
          '<line x1="192" y1="112" x2="204" y2="98" stroke="#3b6ef5" stroke-width="2"/>' +
          '<path d="M 82 185 A 27 27 0 0 0 73 163" fill="none" stroke="#e0662a" stroke-width="2"/>' +
          '<path d="M 218 185 A 27 27 0 0 1 227 163" fill="none" stroke="#e0662a" stroke-width="2"/>' +
          '<text x="150" y="18" text-anchor="middle" font-size="15" fill="#1b2a4a">A</text>' +
          '<text x="42" y="199" font-size="15" fill="#1b2a4a">B</text>' +
          '<text x="250" y="199" font-size="15" fill="#1b2a4a">C</text></svg>',
        concept:
          '<ul><li>두 변 AB, AC의 길이가 같은 삼각형이 <b>이등변삼각형</b>입니다. 두 변이 이루는 각 ∠A를 <b>꼭지각</b>, 나머지 ∠B, ∠C를 <b>밑각</b>이라 해요.</li>' +
          '<li><b>성질 1.</b> 두 밑각의 크기는 서로 같다. (∠B = ∠C)</li>' +
          '<li><b>성질 2.</b> 꼭지각의 이등분선은 밑변을 <b>수직이등분</b>한다.</li></ul>',
        key: "이등변삼각형이면 <b>두 밑각이 같다!</b> 한 밑각 = (180° − 꼭지각) ÷ 2",
        gen: {
          easy: function (r) { var apex = 2 * ri(r, 15, 70); var base = (180 - apex) / 2;
            return DEG("꼭지각이 " + apex + "°인 이등변삼각형에서 한 밑각의 크기는?", base,
              "<p>두 밑각이 같으므로 한 밑각 = (180° − " + apex + "°) ÷ 2 = <b>" + base + "°</b>.</p>"); },
          hard: function (r) { var k = ri(r, 5, 28); var apex = 4 * k; var base = 90 - 2 * k; var ans = 45 + 3 * k;
            return DEG("AB=AC인 이등변삼각형 ABC에서 꼭지각 ∠A = " + apex + "°입니다. ∠B의 이등분선이 변 AC와 만나는 점을 D라 할 때 ∠BDC의 크기는?", ans,
              "<p>밑각 ∠B=∠C=(180−" + apex + ")÷2=" + base + "°. ∠DBC=" + base + "÷2=" + (base/2) + "°. 삼각형 DBC에서 ∠BDC=180−" + (base/2) + "−" + base + "=<b>" + ans + "°</b>.</p>"); }
        }
      },
      {
        id: 2, unit: "중2-2 · 도형의 성질", title: "직각삼각형의 합동 (RHA · RHS)",
        intro: "직각삼각형은 ‘직각’이 이미 정해져 있어서, 일반 삼각형과 다른 특별한 합동 조건 두 가지를 가져요.",
        figure:
          '<svg viewBox="0 0 300 200" width="300" role="img" aria-label="직각삼각형">' +
          '<polygon points="60,170 60,50 240,170" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2.5"/>' +
          '<rect x="60" y="152" width="18" height="18" fill="none" stroke="#3b6ef5" stroke-width="2"/>' +
          '<text x="150" y="103" font-size="14" fill="#e0662a" text-anchor="middle">빗변</text></svg>',
        concept:
          '<ul><li>직각삼각형의 합동조건은 <b>RHA</b>와 <b>RHS</b> 입니다. (R=직각, H=빗변, A=각, S=변)</li>' +
          '<li><b>RHA</b> : 빗변과 한 예각이 각각 같으면 합동.</li>' +
          '<li><b>RHS</b> : 빗변과 다른 한 변이 각각 같으면 합동.</li></ul>',
        key: "두 직각삼각형은 <b>빗변+예각(RHA)</b> 또는 <b>빗변+한 변(RHS)</b>이면 합동!",
        gen: {
          easy: function (r) { var a = ri(r, 20, 70); var ans = 90 - a;
            return DEG("직각삼각형에서 직각이 아닌 한 예각이 " + a + "°일 때, 나머지 한 예각의 크기는?", ans,
              "<p>두 예각의 합은 90°이므로 90° − " + a + "° = <b>" + ans + "°</b>.</p>"); },
          hard: function (r) { var x = ri(r, 2, 9), y = ri(r, 2, 9); var ans = x + y;
            return N("직각이등변삼각형 ABC(∠B=90°, AB=BC)에서 꼭짓점 B를 지나는 직선 ℓ에 A, C에서 내린 수선의 발을 각각 D, E라 합니다. AD = " + x + ", CE = " + y + " 일 때 선분 DE의 길이는?", ans,
              "<p>△ABD≡△BCE (RHA). 따라서 BD=CE=" + y + ", BE=AD=" + x + ". DE=BD+BE=" + y + "+" + x + "=<b>" + ans + "</b>.</p>"); }
        }
      },
      {
        id: 3, unit: "중2-2 · 도형의 성질", title: "삼각형의 외심",
        intro: "삼각형의 세 변의 수직이등분선은 한 점에서 만나요. 그 점을 ‘외심’이라고 합니다.",
        figure:
          '<svg viewBox="0 0 300 210" width="300" role="img" aria-label="외심과 외접원">' +
          '<circle cx="150" cy="105" r="80" fill="none" stroke="#c6cfe0" stroke-width="2" stroke-dasharray="4 4"/>' +
          '<polygon points="150,25 81,145 219,145" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2.5"/>' +
          '<line x1="150" y1="105" x2="150" y2="25" stroke="#e0662a" stroke-width="1.4"/>' +
          '<line x1="150" y1="105" x2="81" y2="145" stroke="#e0662a" stroke-width="1.4"/>' +
          '<line x1="150" y1="105" x2="219" y2="145" stroke="#e0662a" stroke-width="1.4"/>' +
          '<circle cx="150" cy="105" r="3.5" fill="#e0662a"/><text x="158" y="101" font-size="14" fill="#e0662a">O</text></svg>',
        concept:
          '<ul><li><b>외심</b> : 세 변의 수직이등분선이 만나는 점.</li>' +
          '<li>외심에서 세 꼭짓점까지 거리가 같다(OA=OB=OC) → <b>외접원</b>의 중심.</li>' +
          '<li>직각삼각형의 외심은 <b>빗변의 중점</b>(반지름 = 빗변의 절반).</li></ul>',
        key: "외심 = 세 꼭짓점에서 <b>같은 거리</b>! 직각삼각형은 빗변의 중점.",
        gen: {
          easy: function (r) { var h = 2 * ri(r, 3, 12); var ans = h / 2;
            return NC("빗변의 길이가 " + h + "cm인 직각삼각형의 외접원의 반지름은?", ans, "cm",
              "<p>직각삼각형의 외접원의 반지름은 빗변의 절반. " + h + " ÷ 2 = <b>" + ans + "cm</b>.</p>"); },
          hard: function (r) { var x = ri(r, 15, 40), y = ri(r, 15, 40 - Math.max(0, x - 40)); while (x + y > 84) { x = ri(r, 15, 40); y = ri(r, 15, 40); } var ans = 90 - x - y;
            return DEG("삼각형 ABC의 외심을 O라 합니다. ∠OAB = " + x + "°, ∠OBC = " + y + "°일 때 ∠OCA의 크기는?", ans,
              "<p>외심에서는 ∠OAB + ∠OBC + ∠OCA = 90°. 90 − " + x + " − " + y + " = <b>" + ans + "°</b>.</p>"); }
        }
      },
      {
        id: 4, unit: "중2-2 · 도형의 성질", title: "삼각형의 내심",
        intro: "이번엔 세 ‘내각의 이등분선’이 만나는 점, ‘내심’을 배워요.",
        figure:
          '<svg viewBox="0 0 300 200" width="300" role="img" aria-label="내심과 내접원">' +
          '<polygon points="60,170 240,170 150,40" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2.5"/>' +
          '<circle cx="150" cy="123" r="47" fill="none" stroke="#c6cfe0" stroke-width="2" stroke-dasharray="4 4"/>' +
          '<line x1="150" y1="123" x2="150" y2="40" stroke="#e0662a" stroke-width="1.2"/>' +
          '<line x1="150" y1="123" x2="60" y2="170" stroke="#e0662a" stroke-width="1.2"/>' +
          '<line x1="150" y1="123" x2="240" y2="170" stroke="#e0662a" stroke-width="1.2"/>' +
          '<circle cx="150" cy="123" r="3.5" fill="#e0662a"/><text x="158" y="120" font-size="14" fill="#e0662a">I</text></svg>',
        concept:
          '<ul><li><b>내심</b> : 세 내각의 이등분선이 만나는 점.</li>' +
          '<li>내심에서 세 <b>변</b>까지 거리가 같다 → <b>내접원</b>의 중심.</li>' +
          '<li>유용한 공식: <b>∠BIC = 90° + (∠A ÷ 2)</b>.</li></ul>',
        key: "외심=세 꼭짓점, 내심=세 변에서 같은 거리. ∠BIC = 90° + ∠A ÷ 2",
        gen: {
          easy: function (r) { var A = 2 * ri(r, 20, 60); var ans = 90 + A / 2;
            return DEG("삼각형 ABC의 내심을 I라 합니다. ∠A = " + A + "°일 때 ∠BIC의 크기는?", ans,
              "<p>∠BIC = 90° + (∠A ÷ 2) = 90 + " + (A/2) + " = <b>" + ans + "°</b>.</p>"); },
          hard: function (r) { var ib = ri(r, 20, 40), ic = ri(r, 20, 40); while (ib + ic >= 89) { ib = ri(r, 20, 40); ic = ri(r, 20, 40); } var ans = 180 - 2 * (ib + ic);
            return DEG("삼각형 ABC의 내심 I에 대하여 ∠IBC = " + ib + "°, ∠ICB = " + ic + "°입니다. ∠A의 크기는?", ans,
              "<p>∠B=2×" + ib + "=" + (2*ib) + "°, ∠C=2×" + ic + "=" + (2*ic) + "°. ∠A=180−(" + (2*ib) + "+" + (2*ic) + ")=<b>" + ans + "°</b>.</p>"); }
        }
      },
      {
        id: 5, unit: "중2-2 · 도형의 성질", title: "평행사변형의 성질",
        intro: "두 쌍의 대변이 각각 평행한 사각형이 ‘평행사변형’이에요. 세 가지 성질을 익혀요.",
        figure:
          '<svg viewBox="0 0 300 210" width="300" role="img" aria-label="평행사변형">' +
          '<polygon points="70,45 230,45 200,165 40,165" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2.5"/>' +
          '<line x1="70" y1="45" x2="200" y2="165" stroke="#e0662a" stroke-width="1.4"/>' +
          '<line x1="230" y1="45" x2="40" y2="165" stroke="#e0662a" stroke-width="1.4"/>' +
          '<circle cx="135" cy="105" r="3.5" fill="#e0662a"/></svg>',
        concept:
          '<ul><li><b>평행사변형</b> : 두 쌍의 대변이 각각 평행.</li>' +
          '<li>대변의 길이가 같고, 대각의 크기가 같다(이웃각 합 = 180°).</li>' +
          '<li>두 대각선은 서로 다른 것을 이등분한다.</li></ul>',
        key: "평행사변형 → 대변 같음, 대각 같음, 대각선 서로 이등분! (이웃각 합 180°)",
        gen: {
          easy: function (r) { var A = ri(r, 95, 140); var ans = 180 - A;
            return DEG("평행사변형 ABCD에서 ∠A = " + A + "°일 때 이웃한 ∠B의 크기는?", ans,
              "<p>이웃한 두 각의 합은 180°. 180 − " + A + " = <b>" + ans + "°</b>.</p>"); },
          hard: function (r) { var ab = ri(r, 4, 9); var bc = ab + ri(r, 1, 8); var ans = bc - ab;
            return N("평행사변형 ABCD에서 AB = " + ab + ", BC = " + bc + "입니다. ∠A의 이등분선이 변 BC와 만나는 점을 E라 할 때 선분 EC의 길이는?", ans,
              "<p>엇각과 이등분으로 △ABE는 BE=AB인 이등변삼각형. BE=" + ab + ", EC=BC−BE=" + bc + "−" + ab + "=<b>" + ans + "</b>.</p>"); }
        }
      },
      {
        id: 6, unit: "중2-2 · 도형의 성질", title: "평행사변형이 되는 조건",
        intro: "어떤 사각형이 평행사변형인지 확인하려면 다섯 조건 중 하나만 만족하면 됩니다.",
        figure:
          '<svg viewBox="0 0 300 210" width="300" role="img" aria-label="평행사변형 조건">' +
          '<polygon points="70,45 230,45 200,165 40,165" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2.5"/>' +
          '<line x1="70" y1="45" x2="200" y2="165" stroke="#e0662a" stroke-width="1.4"/>' +
          '<line x1="230" y1="45" x2="40" y2="165" stroke="#e0662a" stroke-width="1.4"/>' +
          '<circle cx="135" cy="105" r="3.5" fill="#e0662a"/><text x="145" y="101" font-size="13" fill="#e0662a">O</text></svg>',
        concept:
          '<p>다음 중 <b>하나만</b> 성립하면 평행사변형입니다.</p>' +
          '<ul><li>① 두 쌍의 대변이 평행 &nbsp; ② 두 쌍의 대변 길이가 같음 &nbsp; ③ 두 쌍의 대각이 같음</li>' +
          '<li>④ 두 대각선이 서로 다른 것을 이등분 &nbsp; ⑤ 한 쌍의 대변이 평행하고 길이가 같음</li></ul>',
        key: "위 <b>5가지 조건 중 하나만</b> 만족해도 평행사변형!",
        gen: {
          easy: function (r) { var x = ri(r, 4, 12);
            return N("사각형 ABCD의 두 대각선이 점 O에서 만나고 OA = OC 입니다. 평행사변형이 되려면 OB = " + x + "일 때 OD의 길이는?", x,
              "<p>대각선이 서로 이등분해야 하므로 OD = OB = <b>" + x + "</b>.</p>"); },
          hard: function (r) { var m = pick(r, [2, 3, 4, 5]); var B = 180 / (m + 1); var ans = m * B;
            return DEG("사각형 ABCD에서 ∠A=∠C, ∠B=∠D 이고 ∠A가 ∠B의 " + m + "배입니다. ∠A의 크기는?", ans,
              "<p>이 사각형은 평행사변형이라 ∠A+∠B=180°. " + m + "∠B+∠B=180 → ∠B=" + B + "°, ∠A=" + m + "×" + B + "=<b>" + ans + "°</b>.</p>"); }
        }
      },
      {
        id: 7, unit: "중2-2 · 도형의 성질", title: "여러 가지 사각형",
        intro: "직사각형·마름모·정사각형은 평행사변형에 조건을 더한 도형이에요. 대각선으로 구분해요.",
        figure:
          '<svg viewBox="0 0 320 180" width="320" role="img" aria-label="직사각형과 마름모">' +
          '<rect x="25" y="40" width="110" height="80" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2.5"/>' +
          '<line x1="25" y1="40" x2="135" y2="120" stroke="#e0662a" stroke-width="1.4"/>' +
          '<line x1="135" y1="40" x2="25" y2="120" stroke="#e0662a" stroke-width="1.4"/>' +
          '<text x="80" y="150" text-anchor="middle" font-size="12.5" fill="#5a6480">직사각형: 대각선 길이 같음</text>' +
          '<polygon points="245,35 300,80 245,125 190,80" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2.5"/>' +
          '<line x1="245" y1="35" x2="245" y2="125" stroke="#e0662a" stroke-width="1.4"/>' +
          '<line x1="190" y1="80" x2="300" y2="80" stroke="#e0662a" stroke-width="1.4"/>' +
          '<rect x="245" y="73" width="7" height="7" fill="none" stroke="#e0662a" stroke-width="1.3"/>' +
          '<text x="245" y="150" text-anchor="middle" font-size="12.5" fill="#5a6480">마름모: 수직이등분</text></svg>',
        concept:
          '<ul><li><b>직사각형</b>: 네 각 90° → 두 대각선의 <b>길이가 같다</b>.</li>' +
          '<li><b>마름모</b>: 네 변이 같음 → 대각선이 서로 <b>수직이등분</b>.</li>' +
          '<li><b>정사각형</b>: 둘 다. 마름모·정사각형의 대각선은 각을 이등분.</li></ul>',
        key: "직사각형=대각선 길이 같음 / 마름모=수직이등분 / 정사각형=둘 다!",
        gen: {
          easy: function (r) { var d = ri(r, 6, 20);
            return NC("직사각형 ABCD에서 대각선 AC = " + d + "cm 입니다. 다른 대각선 BD의 길이는?", d, "cm",
              "<p>직사각형의 두 대각선은 길이가 같습니다. BD = AC = <b>" + d + "cm</b>.</p>"); },
          hard: function (r) { var A = 2 * ri(r, 40, 80); var ans = A / 2;
            return DEG("마름모 ABCD에서 ∠A = " + A + "°일 때, 대각선 AC가 ∠A를 나눈 각 ∠DAC의 크기는?", ans,
              "<p>마름모의 대각선은 꼭짓점의 각을 이등분합니다. " + A + " ÷ 2 = <b>" + ans + "°</b>.</p>"); }
        }
      },

      /* ===== 2단원 · 도형의 닮음 ===== */
      {
        id: 8, unit: "중2-2 · 도형의 닮음", title: "닮음의 뜻과 성질",
        intro: "한 도형을 일정한 비율로 확대·축소하면 처음 도형과 ‘닮음’입니다.",
        figure:
          '<svg viewBox="0 0 320 180" width="320" role="img" aria-label="닮은 두 삼각형">' +
          '<polygon points="30,150 100,150 60,90" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2.5"/>' +
          '<polygon points="160,160 300,160 220,40" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2.5"/></svg>',
        concept:
          '<ul><li>닮음이면 대응변의 길이의 비가 모두 같아요. 이 비가 <b>닮음비</b>.</li>' +
          '<li>대응각의 크기는 서로 같습니다.</li>' +
          '<li>닮음비가 $m:n$이면 <b>둘레의 비</b>도 $m:n$.</li></ul>',
        key: "닮음 → 대응변의 비(닮음비) 일정, 대응각 같음. 둘레비 = 닮음비.",
        gen: {
          easy: function (r) { var a = ri(r, 2, 4); var b = a + ri(r, 1, 3); var s = a * ri(r, 2, 6); var big = s * b / a;
            return N("닮음비가 " + a + " : " + b + "인 두 삼각형에서 작은 삼각형의 한 변이 " + s + "일 때, 이에 대응하는 큰 삼각형의 변의 길이는?", big,
              "<p>대응변의 비 = 닮음비. " + s + " × (" + b + "/" + a + ") = <b>" + big + "</b>.</p>"); },
          hard: function (r) { var a = ri(r, 2, 4); var b = a + ri(r, 1, 3); var P = b * ri(r, 4, 10); var small = P * a / b;
            return N("닮음비가 " + a + " : " + b + "인 두 도형에서 큰 도형의 둘레가 " + P + "일 때, 작은 도형의 둘레는?", small,
              "<p>둘레의 비 = 닮음비 = " + a + ":" + b + ". " + P + " × (" + a + "/" + b + ") = <b>" + small + "</b>.</p>"); }
        }
      },
      {
        id: 9, unit: "중2-2 · 도형의 닮음", title: "삼각형의 닮음조건",
        intro: "두 삼각형이 닮음인지 확인하는 세 조건(SSS·SAS·AA)을 배워요.",
        figure:
          '<svg viewBox="0 0 300 110" width="300" role="img" aria-label="삼각형 닮음조건">' +
          '<rect x="6" y="12" width="288" height="86" rx="12" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2"/>' +
          '<text x="150" y="42" text-anchor="middle" font-size="16" fill="#1b2a4a">SSS · SAS · AA</text>' +
          '<text x="150" y="70" text-anchor="middle" font-size="12.5" fill="#5a6480">세 변의 비 / 두 변의 비와 낀각 / 두 각</text></svg>',
        concept:
          '<ul><li><b>SSS</b>: 세 쌍 대응변의 비가 같다. <b>SAS</b>: 두 변의 비와 낀각이 같다.</li>' +
          '<li><b>AA</b>: 두 쌍의 대응각이 같다. (삼각형은 두 각만 같아도 닮음!)</li></ul>',
        key: "닮음조건 <b>SSS · SAS · AA</b>. 특히 두 각만 같아도(AA) 닮음!",
        gen: {
          easy: function (r) { var x = ri(r, 40, 75), y = ri(r, 40, 75); while (x + y > 170) { x = ri(r, 40, 75); y = ri(r, 40, 75); } var ans = 180 - x - y;
            return DEG("AA 닮음인 두 삼각형이 있어요. 한 삼각형의 두 각이 " + x + "°, " + y + "°일 때 닮은 다른 삼각형의 세 번째 각의 크기는?", ans,
              "<p>닮은 삼각형은 대응각이 같습니다. 180 − " + x + " − " + y + " = <b>" + ans + "°</b>.</p>"); },
          hard: function (r) { var m = ri(r, 2, 4); var n = m + ri(r, 1, 3); var a = ri(r, 2, 4); var b = ri(r, 2, 5); var ans = n * b;
            return N("△ABC ∽ △DEF 이고 AB = " + (m*a) + ", DE = " + (n*a) + ", BC = " + (m*b) + "입니다. EF의 길이는?", ans,
              "<p>닮음비 = AB:DE = " + (m*a) + ":" + (n*a) + " = " + m + ":" + n + ". EF = BC × (" + n + "/" + m + ") = <b>" + ans + "</b>.</p>"); }
        }
      },
      {
        id: 10, unit: "중2-2 · 도형의 닮음", title: "평행선과 선분의 비",
        intro: "삼각형에서 한 변에 평행한 선을 그으면 변들이 일정한 비로 나뉩니다.",
        figure:
          '<svg viewBox="0 0 260 190" width="260" role="img" aria-label="평행선과 선분의 비">' +
          '<polygon points="130,20 30,170 230,170" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2.5"/>' +
          '<line x1="80" y1="95" x2="180" y2="95" stroke="#e0662a" stroke-width="2.5"/>' +
          '<text x="150" y="112" font-size="11.5" fill="#5a6480">DE ∥ BC</text></svg>',
        concept:
          '<ul><li>△ABC에서 DE ∥ BC → <b>AD : DB = AE : EC</b>.</li>' +
          '<li>또한 <b>DE : BC = AD : AB</b>.</li></ul>',
        key: "삼각형 안 평행선 → AD:DB = AE:EC, DE:BC = AD:AB.",
        gen: {
          easy: function (r) { var ad = ri(r, 2, 6); var t = ri(r, 1, 3); var ae = ad * t; var db = ri(r, 2, 8); var ec = db * t;
            return N("△ABC에서 DE ∥ BC 이고 AD = " + ad + ", DB = " + db + ", AE = " + ae + "입니다. EC의 길이는?", ec,
              "<p>AD : DB = AE : EC → " + ad + " : " + db + " = " + ae + " : EC → EC = <b>" + ec + "</b>.</p>"); },
          hard: function (r) { var ad = ri(r, 2, 5); var db = ri(r, 2, 6); var ab = ad + db; var f = ri(r, 2, 4); var bc = ab * f; var de = ad * f;
            return N("△ABC에서 DE ∥ BC 이고 AD = " + ad + ", DB = " + db + ", BC = " + bc + "입니다. DE의 길이는?", de,
              "<p>DE : BC = AD : AB = " + ad + " : " + ab + ". DE = " + bc + " × (" + ad + "/" + ab + ") = <b>" + de + "</b>.</p>"); }
        }
      },
      {
        id: 11, unit: "중2-2 · 도형의 닮음", title: "삼각형의 무게중심",
        intro: "삼각형의 세 중선은 한 점에서 만나요. 그 점이 무게중심입니다.",
        figure:
          '<svg viewBox="0 0 260 190" width="260" role="img" aria-label="무게중심">' +
          '<polygon points="130,20 30,170 230,170" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2.5"/>' +
          '<line x1="130" y1="20" x2="130" y2="170" stroke="#e0662a" stroke-width="1.4"/>' +
          '<line x1="30" y1="170" x2="180" y2="95" stroke="#e0662a" stroke-width="1.4"/>' +
          '<line x1="230" y1="170" x2="80" y2="95" stroke="#e0662a" stroke-width="1.4"/>' +
          '<circle cx="130" cy="120" r="4" fill="#e0662a"/><text x="138" y="118" font-size="13" fill="#e0662a">G</text></svg>',
        concept:
          '<ul><li><b>무게중심 G</b>: 세 중선이 만나는 점.</li>' +
          '<li>중선을 꼭짓점 쪽에서부터 <b>2 : 1</b>로 나눕니다.</li></ul>',
        key: "무게중심은 중선을 <b>2 : 1</b>로 나눈다 (꼭짓점 : 중점).",
        gen: {
          easy: function (r) { var ad = 3 * ri(r, 2, 6); var ans = ad * 2 / 3;
            return N("무게중심 G가 중선 AD를 지날 때 AD = " + ad + "입니다. AG의 길이는? (AG : GD = 2 : 1)", ans,
              "<p>AG는 중선의 2/3. " + ad + " × (2/3) = <b>" + ans + "</b>.</p>"); },
          hard: function (r) { var ag = 2 * ri(r, 2, 8); var ans = ag * 3 / 2;
            return N("삼각형의 무게중심 G에 대하여 중선 AD 위에서 AG = " + ag + "입니다. 중선 AD의 전체 길이는?", ans,
              "<p>AG = AD의 2/3 이므로 AD = " + ag + " × (3/2) = <b>" + ans + "</b>.</p>"); }
        }
      },
      {
        id: 12, unit: "중2-2 · 도형의 닮음", title: "닮음의 활용 (넓이·부피의 비)",
        intro: "닮음비를 알면 넓이·부피의 비도 바로 구할 수 있어요.",
        figure:
          '<svg viewBox="0 0 300 120" width="300" role="img" aria-label="넓이비 부피비">' +
          '<rect x="6" y="14" width="288" height="92" rx="12" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2"/>' +
          '<text x="150" y="48" text-anchor="middle" font-size="15" fill="#1b2a4a">닮음비 m : n</text>' +
          '<text x="150" y="76" text-anchor="middle" font-size="14" fill="#e0662a">넓이비 m² : n²  ·  부피비 m³ : n³</text></svg>',
        concept:
          '<ul><li>닮음비 $m:n$ → <b>넓이비 $m^2:n^2$</b>.</li>' +
          '<li>닮음비 $m:n$ → <b>부피비 $m^3:n^3$</b>.</li></ul>',
        key: "닮음비 $m:n$ → 넓이비 $m^2:n^2$, 부피비 $m^3:n^3$.",
        gen: {
          easy: function (r) { var a = ri(r, 2, 4); var b = a + ri(r, 1, 2);
            return RATIO("닮음비가 " + a + " : " + b + "인 두 도형의 넓이의 비를 가장 간단한 자연수의 비로 나타내시오.", a * a, b * b,
              "<p>넓이비 = (닮음비)² = " + a + "² : " + b + "² = <b>" + (a*a) + " : " + (b*b) + "</b>.</p>"); },
          hard: function (r) { var k = ri(r, 2, 3); var V = ri(r, 2, 9); var ans = V * k * k * k;
            return N("닮음비가 1 : " + k + "인 두 닮은 입체에서 작은 입체의 부피가 " + V + "일 때, 큰 입체의 부피는?", ans,
              "<p>부피비 = 1 : " + k + "³ = 1 : " + (k*k*k) + ". " + V + " × " + (k*k*k) + " = <b>" + ans + "</b>.</p>"); }
        }
      },

      /* ===== 3단원 · 피타고라스 정리 ===== */
      {
        id: 13, unit: "중2-2 · 피타고라스 정리", title: "피타고라스 정리",
        intro: "직각삼각형에서 세 변의 길이 사이에 성립하는 유명한 관계식을 배워요.",
        figure:
          '<svg viewBox="0 0 240 190" width="240" role="img" aria-label="피타고라스">' +
          '<polygon points="40,160 40,50 200,160" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2.5"/>' +
          '<rect x="40" y="142" width="18" height="18" fill="none" stroke="#3b6ef5" stroke-width="2"/>' +
          '<text x="30" y="110" font-size="14" fill="#1b2a4a">a</text>' +
          '<text x="115" y="176" font-size="14" fill="#1b2a4a">b</text>' +
          '<text x="128" y="98" font-size="14" fill="#e0662a">c</text></svg>',
        concept:
          '<ul><li>직각을 낀 두 변 $a$, $b$, 빗변 $c$ → <b>$a^2 + b^2 = c^2$</b>.</li>' +
          '<li>유명한 예: 3,4,5 / 5,12,13 / 8,15,17.</li></ul>',
        key: "직각삼각형 → <b>$a^2 + b^2 = c^2$</b> (빗변이 $c$).",
        gen: {
          easy: function (r) { var t = pick(r, TRIPLES); var a = t[0], b = t[1], c = t[2];
            return N("직각을 낀 두 변의 길이가 " + a + ", " + b + "인 직각삼각형의 빗변의 길이는?", c,
              "<p>$c^2 = " + a + "^2 + " + b + "^2 = " + (a*a+b*b) + "$ → <b>" + c + "</b>.</p>"); },
          hard: function (r) { var t = pick(r, TRIPLES); var a = t[0], b = t[1], c = t[2];
            return N("빗변의 길이가 " + c + ", 직각을 낀 한 변의 길이가 " + a + "인 직각삼각형에서 나머지 한 변의 길이는?", b,
              "<p>$b^2 = " + c + "^2 − " + a + "^2 = " + (c*c-a*a) + "$ → <b>" + b + "</b>.</p>"); }
        }
      },
      {
        id: 14, unit: "중2-2 · 피타고라스 정리", title: "피타고라스 정리의 활용",
        intro: "대각선, 좌표평면 위 두 점 사이의 거리 등에 두루 쓰여요.",
        figure:
          '<svg viewBox="0 0 220 160" width="220" role="img" aria-label="대각선">' +
          '<rect x="30" y="30" width="150" height="100" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2.5"/>' +
          '<line x1="30" y1="130" x2="180" y2="30" stroke="#e0662a" stroke-width="2"/></svg>',
        concept:
          '<ul><li>직사각형 대각선: (대각선)² = (가로)² + (세로)².</li>' +
          '<li>두 점 사이 거리: $\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$.</li></ul>',
        key: "대각선·거리 모두 <b>가로²+세로²</b> 에서 출발.",
        gen: {
          easy: function (r) { var t = pick(r, TRIPLES); var a = t[0], b = t[1], c = t[2];
            return N("가로 " + a + ", 세로 " + b + "인 직사각형의 대각선의 길이는?", c,
              "<p>대각선² = " + a + "² + " + b + "² = " + (a*a+b*b) + " → <b>" + c + "</b>.</p>"); },
          hard: function (r) { var t = pick(r, TRIPLES); var a = t[0], b = t[1], c = t[2];
            var x1 = ri(r, -3, 3), y1 = ri(r, -3, 4); var sx = pick(r, [-1, 1]), sy = pick(r, [-1, 1]);
            var x2 = x1 + a * sx, y2 = y1 + b * sy;
            return N("좌표평면 위의 두 점 (" + x1 + ", " + y1 + ") 과 (" + x2 + ", " + y2 + ") 사이의 거리는?", c,
              "<p>거리² = (" + (x2-x1) + ")² + (" + (y2-y1) + ")² = " + (a*a) + " + " + (b*b) + " = " + (a*a+b*b) + " → <b>" + c + "</b>.</p>"); }
        }
      },

      /* ===== 4단원 · 확률 ===== */
      {
        id: 15, unit: "중2-2 · 확률", title: "경우의 수",
        intro: "어떤 일이 일어나는 가짓수가 ‘경우의 수’예요. 합의 법칙·곱의 법칙을 배웁니다.",
        figure:
          '<svg viewBox="0 0 120 120" width="120" role="img" aria-label="주사위">' +
          '<rect x="20" y="20" width="80" height="80" rx="14" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2.5"/>' +
          '<circle cx="40" cy="40" r="6" fill="#1b2a4a"/><circle cx="60" cy="60" r="6" fill="#1b2a4a"/><circle cx="80" cy="80" r="6" fill="#1b2a4a"/></svg>',
        concept:
          '<ul><li><b>합의 법칙</b>: 동시에 일어나지 않으면 <b>더한다</b>.</li>' +
          '<li><b>곱의 법칙</b>: 잇따라 일어나면 <b>곱한다</b>.</li></ul>',
        key: "‘또는’이면 더하기, ‘그리고(잇따라)’면 곱하기.",
        gen: {
          easy: function (r) { var v = pick(r, [["짝수의 눈", 3], ["홀수의 눈", 3], ["3 이상의 눈", 4], ["5 이하의 눈", 5], ["소수의 눈", 3]]);
            return N("주사위 한 개를 던질 때 " + v[0] + "이 나오는 경우의 수는?", v[1],
              "<p>해당하는 눈을 세면 <b>" + v[1] + "</b>가지입니다.</p>"); },
          hard: function (r) { var a = ri(r, 2, 5), b = ri(r, 2, 5);
            return N("서로 다른 상의 " + a + "벌과 하의 " + b + "벌이 있어요. 상의와 하의를 하나씩 골라 입는 방법의 수는?", a * b,
              "<p>곱의 법칙: " + a + " × " + b + " = <b>" + (a*b) + "</b>가지.</p>"); }
        }
      },
      {
        id: 16, unit: "중2-2 · 확률", title: "확률의 뜻",
        intro: "확률은 어떤 사건이 일어날 가능성을 수로 나타낸 것이에요.",
        figure:
          '<svg viewBox="0 0 300 90" width="300" role="img" aria-label="확률 정의">' +
          '<rect x="6" y="12" width="288" height="66" rx="12" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2"/>' +
          '<text x="150" y="52" text-anchor="middle" font-size="14.5" fill="#1b2a4a">확률 = 사건의 경우의 수 ÷ 전체 경우의 수</text></svg>',
        concept:
          '<ul><li>(사건의 경우의 수) ÷ (전체 경우의 수).</li>' +
          '<li>확률은 항상 0 이상 1 이하.</li></ul>',
        key: "확률 = <b>사건의 경우의 수 ÷ 전체 경우의 수</b>.",
        gen: {
          easy: function (r) { var v = pick(r, [["3의 배수", 2], ["짝수", 3], ["4 이상", 3], ["소수", 3], ["2 이하", 2]]);
            return FR("주사위 한 개를 던질 때 " + v[0] + "의 눈이 나올 확률을 기약분수로 나타내면?", v[1], 6,
              "<p>해당 경우 " + v[1] + "가지 / 전체 6가지 = <b>" + (function(){var g=gcd(v[1],6);return (v[1]/g)+"/"+(6/g);})() + "</b>.</p>"); },
          hard: function (r) { var n = ri(r, 2, 3);
            return FR("동전 " + n + "개를 동시에 던질 때 모두 앞면이 나올 확률을 분수로 나타내면?", 1, Math.pow(2, n),
              "<p>전체 " + Math.pow(2, n) + "가지 중 모두 앞면은 1가지 → <b>1/" + Math.pow(2, n) + "</b>.</p>"); }
        }
      },
      {
        id: 17, unit: "중2-2 · 확률", title: "확률의 계산",
        intro: "여사건(일어나지 않을 확률)과 ‘또는’ 확률을 배워요.",
        figure:
          '<svg viewBox="0 0 300 90" width="300" role="img" aria-label="여사건">' +
          '<rect x="6" y="12" width="288" height="66" rx="12" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2"/>' +
          '<text x="150" y="52" text-anchor="middle" font-size="15" fill="#1b2a4a">(안 일어날 확률) = 1 − (일어날 확률)</text></svg>',
        concept:
          '<ul><li><b>여사건</b>: (안 일어날 확률) = 1 − (일어날 확률).</li>' +
          '<li>동시에 안 일어나는 A 또는 B → 확률을 더한다.</li></ul>',
        key: "안 일어날 확률 = 1 − (일어날 확률). ‘또는’은 더하기.",
        gen: {
          easy: function (r) { var d = pick(r, [4, 5, 6, 8]); var a = ri(r, 1, d - 1);
            return FR("어떤 사건이 일어날 확률이 " + a + "/" + d + "일 때, 일어나지 않을 확률을 분수로 나타내면?", d - a, d,
              "<p>1 − " + a + "/" + d + " = <b>" + (function(){var g=gcd(d-a,d);return ((d-a)/g)+"/"+(d/g);})() + "</b>.</p>"); },
          hard: function (r) { var v = pick(r, [["2 이하 또는 5 이상", 4], ["3의 배수 또는 1", 3], ["짝수 또는 5", 4], ["4 이상", 3]]);
            return FR("주사위 한 개를 던져 " + v[0] + "의 눈이 나올 확률을 분수로 나타내면?", v[1], 6,
              "<p>해당 눈은 " + v[1] + "가지. " + v[1] + "/6 = <b>" + (function(){var g=gcd(v[1],6);return (v[1]/g)+"/"+(6/g);})() + "</b>.</p>"); }
        }
      },

      /* ===== 5단원 · 제곱근과 실수 ===== */
      {
        id: 18, unit: "중3-1 · 제곱근과 실수", title: "제곱근의 뜻",
        intro: "제곱해서 어떤 수가 되는 수를 그 수의 ‘제곱근’이라고 해요.",
        figure:
          '<svg viewBox="0 0 300 90" width="300" role="img" aria-label="제곱근">' +
          '<rect x="6" y="12" width="288" height="66" rx="12" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2"/>' +
          '<text x="150" y="52" text-anchor="middle" font-size="17" fill="#1b2a4a">x² = a  ⇔  x = ±√a  (a ≥ 0)</text></svg>',
        concept:
          '<ul><li>$a\\,(a\\ge0)$의 제곱근은 <b>$+\\sqrt{a}$ 와 $-\\sqrt{a}$</b> 두 개.</li>' +
          '<li>$\\sqrt{a}$ 는 양의 제곱근. 예: $\\sqrt{9}=3$.</li></ul>',
        key: "$a$의 제곱근은 <b>$\\pm\\sqrt{a}$</b>, $\\sqrt{a}$는 그중 양수.",
        gen: {
          easy: function (r) { var n = ri(r, 2, 15);
            return N(n * n + "의 양의 제곱근은?", n,
              "<p>제곱해서 " + (n*n) + "이 되는 양수는 " + n + " ($" + n + "^2=" + (n*n) + "$). 답 <b>" + n + "</b>.</p>"); },
          hard: function (r) { var a = ri(r, 2, 9), b = ri(r, 2, 9);
            return N("$\\sqrt{" + (a*a) + "} + \\sqrt{" + (b*b) + "}$ 의 값은?", a + b,
              "<p>$\\sqrt{" + (a*a) + "}=" + a + "$, $\\sqrt{" + (b*b) + "}=" + b + "$ → " + a + " + " + b + " = <b>" + (a+b) + "</b>.</p>"); }
        }
      },
      {
        id: 19, unit: "중3-1 · 제곱근과 실수", title: "무리수와 실수",
        intro: "분수로 나타낼 수 없는 수, 무리수를 배워요.",
        figure:
          '<svg viewBox="0 0 300 110" width="300" role="img" aria-label="실수 체계">' +
          '<rect x="6" y="12" width="288" height="90" rx="12" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2"/>' +
          '<text x="150" y="42" text-anchor="middle" font-size="15" fill="#1b2a4a">실수 = 유리수 + 무리수</text>' +
          '<text x="150" y="72" text-anchor="middle" font-size="12.5" fill="#5a6480">무리수: √2, √3, π (순환하지 않는 무한소수)</text></svg>',
        concept:
          '<ul><li><b>무리수</b>: 분수로 못 나타내는 수(순환하지 않는 무한소수).</li>' +
          '<li>단 $\\sqrt{4}=2$ 처럼 근호를 벗기면 유리수.</li>' +
          '<li>유리수 + 무리수 = <b>실수</b>.</li></ul>',
        key: "근호를 못 벗기는 수 = <b>무리수</b>.",
        gen: {
          easy: function (r) { var v = pick(r, [["√2", "무리수"], ["√9", "유리수"], ["√7", "무리수"], ["√16", "유리수"], ["π", "무리수"], ["√5", "무리수"], ["√25", "유리수"], ["√36", "유리수"], ["√3", "무리수"]]);
            return TXT(v[0] + " 는 유리수일까요, 무리수일까요? (‘유리수’ 또는 ‘무리수’)", v[1], [v[1]],
              "<p>" + v[0] + " 는 <b>" + v[1] + "</b>입니다." + (v[1] === "유리수" ? " (근호를 벗길 수 있어요)" : " (순환하지 않는 무한소수)") + "</p>"); },
          hard: function (r) { var a = ri(r, 2, 12), b = ri(r, 2, 12);
            return N("$(\\sqrt{" + a + "})^2 + (-\\sqrt{" + b + "})^2$ 의 값은?", a + b,
              "<p>$(\\sqrt{" + a + "})^2=" + a + "$, $(-\\sqrt{" + b + "})^2=" + b + "$ → <b>" + (a+b) + "</b>.</p>"); }
        }
      },
      {
        id: 20, unit: "중3-1 · 제곱근과 실수", title: "근호를 포함한 식의 계산",
        intro: "근호끼리 곱하고, 같은 무리수끼리 더하고 빼는 법을 배워요.",
        figure:
          '<svg viewBox="0 0 300 90" width="300" role="img" aria-label="근호 계산">' +
          '<rect x="6" y="12" width="288" height="66" rx="12" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2"/>' +
          '<text x="150" y="52" text-anchor="middle" font-size="16" fill="#1b2a4a">√a × √b = √(ab)</text></svg>',
        concept:
          '<ul><li>$\\sqrt{a}\\times\\sqrt{b}=\\sqrt{ab}$, &nbsp; $\\sqrt{50}=5\\sqrt{2}$.</li>' +
          '<li>같은 무리수끼리만 덧셈·뺄셈: $3\\sqrt2+2\\sqrt2=5\\sqrt2$.</li></ul>',
        key: "$\\sqrt{a}\\sqrt{b}=\\sqrt{ab}$, 같은 $\\sqrt{\\ }$끼리만 덧셈·뺄셈.",
        gen: {
          easy: function (r) { var a = ri(r, 2, 6), k = ri(r, 2, 6); var ans = a * k;
            return N("$\\sqrt{" + a + "} \\times \\sqrt{" + (a*k*k) + "}$ 의 값은?", ans,
              "<p>$\\sqrt{" + a + "}\\times\\sqrt{" + (a*k*k) + "}=\\sqrt{" + (a*a*k*k) + "}=$ <b>" + ans + "</b>.</p>"); },
          hard: function (r) { var p = ri(r, 3, 7), q = ri(r, 1, p - 1); var ans = p - q;
            return N("$\\sqrt{" + (2*p*p) + "} - \\sqrt{" + (2*q*q) + "} = a\\sqrt{2}$ 일 때 $a$ 의 값은?", ans,
              "<p>$\\sqrt{" + (2*p*p) + "}=" + p + "\\sqrt2$, $\\sqrt{" + (2*q*q) + "}=" + q + "\\sqrt2$ → $(" + p + "-" + q + ")\\sqrt2$. $a=$ <b>" + ans + "</b>.</p>"); }
        }
      },

      /* ===== 6단원 · 곱셈과 인수분해 ===== */
      {
        id: 21, unit: "중3-1 · 곱셈과 인수분해", title: "곱셈 공식",
        intro: "다항식의 곱을 빠르게 전개하는 공식을 익혀요.",
        figure:
          '<svg viewBox="0 0 300 110" width="300" role="img" aria-label="곱셈 공식">' +
          '<rect x="6" y="12" width="288" height="90" rx="12" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2"/>' +
          '<text x="150" y="44" text-anchor="middle" font-size="14.5" fill="#1b2a4a">(a+b)² = a² + 2ab + b²</text>' +
          '<text x="150" y="76" text-anchor="middle" font-size="14.5" fill="#1b2a4a">(a+b)(a−b) = a² − b²</text></svg>',
        concept:
          '<ul><li>$(a\\pm b)^2 = a^2 \\pm 2ab + b^2$, &nbsp; $(a+b)(a-b)=a^2-b^2$.</li>' +
          '<li>$(x+a)(x+b)=x^2+(a+b)x+ab$.</li></ul>',
        key: "핵심: $(a\\pm b)^2$, $(a+b)(a-b)$, $(x+a)(x+b)$.",
        gen: {
          easy: function (r) { var n = ri(r, 2, 9);
            return N("$(x+" + n + ")^2$ 을 전개했을 때 상수항은?", n * n,
              "<p>$(x+" + n + ")^2=x^2+" + (2*n) + "x+" + (n*n) + "$. 상수항 <b>" + (n*n) + "</b>.</p>"); },
          hard: function (r) { var a = ri(r, 2, 7), b = -ri(r, 1, 6); var coeff = a + b;
            return NEG("$" + fac(a) + fac(b) + "$ 를 전개했을 때 $x$ 의 계수는?", coeff,
              "<p>$x$의 계수 = " + a + " + (" + b + ") = <b>" + coeff + "</b>.</p>"); }
        }
      },
      {
        id: 22, unit: "중3-1 · 곱셈과 인수분해", title: "인수분해",
        intro: "전개의 반대! 다항식을 곱의 꼴로 바꾸는 것을 인수분해라고 해요.",
        figure:
          '<svg viewBox="0 0 300 110" width="300" role="img" aria-label="인수분해">' +
          '<rect x="6" y="12" width="288" height="90" rx="12" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2"/>' +
          '<text x="150" y="44" text-anchor="middle" font-size="14.5" fill="#1b2a4a">a² − b² = (a+b)(a−b)</text>' +
          '<text x="150" y="76" text-anchor="middle" font-size="13.5" fill="#1b2a4a">x²+(a+b)x+ab = (x+a)(x+b)</text></svg>',
        concept:
          '<ul><li>$a^2-b^2=(a+b)(a-b)$.</li>' +
          '<li>$x^2+(a+b)x+ab=(x+a)(x+b)$: 곱=상수항, 합=$x$계수인 두 수.</li></ul>',
        key: "인수분해 = 전개의 반대. 곱=상수항, 합=$x$계수인 두 수 찾기.",
        gen: {
          easy: function (r) { var n = ri(r, 2, 9);
            return N("$x^2 - " + (n*n) + " = (x+" + n + ")(x-a)$ 일 때 $a$ 의 값은?", n,
              "<p>$x^2-" + (n*n) + "=(x+" + n + ")(x-" + n + ")$. $a=$ <b>" + n + "</b>.</p>"); },
          hard: function (r) { var a = ri(r, 1, 5), b = a + ri(r, 1, 5);
            return N("$x^2 + " + (a+b) + "x + " + (a*b) + " = (x+a)(x+b)$ (단, $a<b$) 로 인수분해할 때 $b$ 의 값은?", b,
              "<p>곱이 " + (a*b) + ", 합이 " + (a+b) + "인 두 수는 " + a + ", " + b + ". $b=$ <b>" + b + "</b>.</p>"); }
        }
      },
      {
        id: 23, unit: "중3-1 · 곱셈과 인수분해", title: "인수분해의 활용",
        intro: "곱셈 공식으로 큰 수의 계산을 암산처럼 빠르게 할 수 있어요.",
        figure:
          '<svg viewBox="0 0 300 90" width="300" role="img" aria-label="수 계산 활용">' +
          '<rect x="6" y="12" width="288" height="66" rx="12" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2"/>' +
          '<text x="150" y="52" text-anchor="middle" font-size="15" fill="#1b2a4a">a²−b² = (a+b)(a−b)</text></svg>',
        concept:
          '<ul><li>$a^2-b^2=(a+b)(a-b)$ → $51^2-49^2$ 같은 계산이 쉬워요.</li>' +
          '<li>$(a+b)^2$ 로 $98^2+2\\cdot98\\cdot2+2^2=(98+2)^2$.</li></ul>',
        key: "큰 수 계산은 <b>곱셈 공식으로 묶어서</b> 간단히!",
        gen: {
          easy: function (r) { var base = pick(r, [100, 50, 200, 30, 20]); var k = ri(r, 1, 3); var N0 = base - k; var ans = base * base;
            return N("$" + N0 + "^2 + 2\\times" + N0 + "\\times" + k + " + " + k + "^2$ 의 값은?", ans,
              "<p>$(" + N0 + "+" + k + ")^2 = " + base + "^2 = $ <b>" + ans + "</b>.</p>"); },
          hard: function (r) { var d = ri(r, 1, 9); var a = 50 + d, b = 50 - d; var ans = a * a - b * b;
            return N("$" + a + "^2 - " + b + "^2$ 의 값은?", ans,
              "<p>$(" + a + "+" + b + ")(" + a + "-" + b + ") = " + (a+b) + " \\times " + (a-b) + " = $ <b>" + ans + "</b>.</p>"); }
        }
      },

      /* ===== 7단원 · 이차방정식 ===== */
      {
        id: 24, unit: "중3-1 · 이차방정식", title: "이차방정식의 풀이 (인수분해)",
        intro: "$ax^2+bx+c=0$ 꼴을 인수분해로 푸는 방법을 배워요.",
        figure:
          '<svg viewBox="0 0 300 90" width="300" role="img" aria-label="AB=0">' +
          '<rect x="6" y="12" width="288" height="66" rx="12" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2"/>' +
          '<text x="150" y="52" text-anchor="middle" font-size="16" fill="#1b2a4a">AB = 0  ⇔  A = 0 또는 B = 0</text></svg>',
        concept:
          '<ul><li>$AB=0 \\Rightarrow A=0$ 또는 $B=0$.</li>' +
          '<li>좌변을 인수분해한 뒤 각 인수를 0으로 놓고 풀어요.</li></ul>',
        key: "인수분해 후 <b>각 괄호 = 0</b> 으로 놓고 근을 구한다.",
        gen: {
          easy: function (r) { var p = ri(r, 1, 8), q = ri(r, 1, 8);
            return N("$(x-" + p + ")(x-" + q + ")=0$ 의 두 근의 합은?", p + q,
              "<p>$x=" + p + "$ 또는 $x=" + q + "$. 합 = <b>" + (p+q) + "</b>.</p>"); },
          hard: function (r) { var p = ri(r, 1, 6), q = p + ri(r, 1, 5);
            return N("$x^2 - " + (p+q) + "x + " + (p*q) + " = 0$ 의 두 근 중 큰 근은?", q,
              "<p>$(x-" + p + ")(x-" + q + ")=0$ → $x=" + p + "$ 또는 $x=" + q + "$. 큰 근 <b>" + q + "</b>.</p>"); }
        }
      },
      {
        id: 25, unit: "중3-1 · 이차방정식", title: "근의 공식과 근과 계수",
        intro: "판별식과 근·계수의 관계를 배워요.",
        figure:
          '<svg viewBox="0 0 300 90" width="300" role="img" aria-label="근의 공식">' +
          '<rect x="6" y="12" width="288" height="66" rx="12" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2"/>' +
          '<text x="150" y="50" text-anchor="middle" font-size="15" fill="#1b2a4a">x = (−b ± √(b²−4ac)) / 2a</text></svg>',
        concept:
          '<ul><li>근의 공식: $x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}$.</li>' +
          '<li>판별식 $b^2-4ac$ 로 근의 개수를 판단.</li>' +
          '<li>두 근의 합 $=-\\dfrac{b}{a}$, 곱 $=\\dfrac{c}{a}$.</li></ul>',
        key: "판별식 $b^2-4ac$, 두 근의 합 $=-b/a$, 곱 $=c/a$.",
        gen: {
          easy: function (r) { var b = ri(r, 1, 6), c = -ri(r, 1, 6); var ans = b * b - 4 * c;
            return N("이차방정식 $" + pxc(b, c) + " = 0$ 에서 판별식 $b^2-4ac$ 의 값은? ($a=1$)", ans,
              "<p>$b^2-4ac = " + b + "^2 - 4(1)(" + c + ") = " + (b*b) + " + " + (-4*c) + " = $ <b>" + ans + "</b>.</p>"); },
          hard: function (r) { var p = ri(r, -4, 6), q = ri(r, -4, 6); var b = -(p + q), c = p * q; var ans = p + q;
            return NEG("$" + pxc(b, c) + " = 0$ 의 두 근의 합은? (근과 계수의 관계)", ans,
              "<p>두 근의 합 $=-\\dfrac{b}{a}=-(" + b + ")=$ <b>" + ans + "</b>.</p>"); }
        }
      },
      {
        id: 26, unit: "중3-1 · 이차방정식", title: "이차방정식의 활용",
        intro: "문장을 이차방정식으로 세워 풀고, 조건에 맞는 근을 택해요.",
        figure:
          '<svg viewBox="0 0 300 90" width="300" role="img" aria-label="식 세우기">' +
          '<rect x="6" y="12" width="288" height="66" rx="12" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2"/>' +
          '<text x="150" y="52" text-anchor="middle" font-size="14.5" fill="#1b2a4a">문장 → 식 → 풀기 → 조건 확인</text></svg>',
        concept:
          '<ul><li>구하려는 것을 $x$로 놓고 식을 세워요.</li>' +
          '<li>풀고 나서 <b>조건(자연수·양수)에 맞는 근</b>만 답으로.</li></ul>',
        key: "식 세우기 → 풀기 → <b>조건에 맞는 근만 채택</b>.",
        gen: {
          easy: function (r) { var n = ri(r, 3, 12); var prod = n * (n + 1);
            return N("연속하는 두 자연수의 곱이 " + prod + "일 때, 두 수 중 작은 수는?", n,
              "<p>$x(x+1)=" + prod + "$ → $(x-" + n + ")(x+" + (n+1) + ")=0$. 자연수 조건에서 $x=$ <b>" + n + "</b>.</p>"); },
          hard: function (r) { var p = ri(r, 3, 9), q = ri(r, 1, p - 1); var coef = p - q, konst = p * q;
            return N("어떤 양수를 제곱하면 그 수의 " + coef + "배보다 " + konst + "만큼 큽니다. 이 수는?", p,
              "<p>$x^2 = " + coef + "x + " + konst + "$ → $x^2-" + coef + "x-" + konst + "=0$ → $(x-" + p + ")(x+" + q + ")=0$. 양수 $x=$ <b>" + p + "</b>.</p>"); }
        }
      },

      /* ===== 8단원 · 이차함수 ===== */
      {
        id: 27, unit: "중3-1 · 이차함수", title: "이차함수의 그래프 y = ax²",
        intro: "$y=ax^2$ 의 그래프는 원점을 꼭짓점으로 하는 포물선이에요.",
        figure:
          '<svg viewBox="0 0 240 180" width="240" role="img" aria-label="포물선">' +
          '<line x1="20" y1="150" x2="220" y2="150" stroke="#c6cfe0" stroke-width="1.5"/>' +
          '<line x1="120" y1="15" x2="120" y2="165" stroke="#c6cfe0" stroke-width="1.5"/>' +
          '<path d="M 40 30 Q 120 230 200 30" fill="none" stroke="#3b6ef5" stroke-width="3"/>' +
          '<circle cx="120" cy="150" r="3.5" fill="#e0662a"/></svg>',
        concept:
          '<ul><li>$y=ax^2$ → 원점 꼭짓점 포물선.</li>' +
          '<li>$a>0$이면 ∪, $a<0$이면 ∩. $|a|$ 클수록 폭이 좁음.</li></ul>',
        key: "$y=ax^2$ → 원점 꼭짓점. $a>0$은 ∪, $a<0$은 ∩.",
        gen: {
          easy: function (r) { var a = ri(r, 1, 4), x0 = ri(r, 2, 5); var ans = a * x0 * x0;
            return N("이차함수 $y = " + a + "x^2$ 에서 $x = " + x0 + "$ 일 때 $y$ 의 값은?", ans,
              "<p>$y = " + a + " \\times " + x0 + "^2 = " + a + " \\times " + (x0*x0) + " = $ <b>" + ans + "</b>.</p>"); },
          hard: function (r) { var p = ri(r, 2, 5), a = ri(r, 2, 5); var val = a * p * p;
            return N("이차함수 $y = ax^2$ 의 그래프가 점 (" + p + ", " + val + ") 를 지날 때 $a$ 의 값은?", a,
              "<p>$" + val + " = a \\times " + p + "^2 = " + (p*p) + "a$ → $a=$ <b>" + a + "</b>.</p>"); }
        }
      },
      {
        id: 28, unit: "중3-1 · 이차함수", title: "그래프의 평행이동",
        intro: "$y=a(x-p)^2+q$ 의 꼭짓점은 $(p, q)$ 입니다.",
        figure:
          '<svg viewBox="0 0 240 180" width="240" role="img" aria-label="평행이동">' +
          '<line x1="20" y1="150" x2="220" y2="150" stroke="#c6cfe0" stroke-width="1.5"/>' +
          '<line x1="60" y1="15" x2="60" y2="165" stroke="#c6cfe0" stroke-width="1.5"/>' +
          '<path d="M 90 30 Q 150 170 210 30" fill="none" stroke="#3b6ef5" stroke-width="3"/>' +
          '<circle cx="150" cy="100" r="3.5" fill="#e0662a"/><text x="156" y="98" font-size="12" fill="#e0662a">(p, q)</text></svg>',
        concept:
          '<ul><li>$y=a(x-p)^2+q$ 의 꼭짓점은 <b>$(p, q)$</b>. (부호 주의)</li>' +
          '<li>$x$축으로 $p$, $y$축으로 $q$ 만큼 평행이동.</li></ul>',
        key: "$y=a(x-p)^2+q$ → 꼭짓점 <b>$(p, q)$</b>.",
        gen: {
          easy: function (r) { var p = ri(r, -4, 6); while (p === 0) p = ri(r, -4, 6); var q = ri(r, 1, 6);
            var form = "y = (x " + (p >= 0 ? "− " + p : "+ " + (-p)) + ")^2 + " + q;
            return NEG("이차함수 $" + form + "$ 의 꼭짓점의 $x$ 좌표는?", p,
              "<p>꼭짓점은 $(" + p + ", " + q + ")$ 이므로 $x$좌표는 <b>" + p + "</b>.</p>"); },
          hard: function (r) { var p = ri(r, 1, 5), q = ri(r, -6, 7); while (q === 0) q = ri(r, -6, 7); var a = ri(r, 2, 3);
            var form = "y = " + a + "(x − " + p + ")^2 " + (q >= 0 ? "+ " + q : "− " + (-q));
            return NEG("이차함수 $" + form + "$ 의 꼭짓점의 $y$ 좌표는?", q,
              "<p>꼭짓점은 $(" + p + ", " + q + ")$ 이므로 $y$좌표는 <b>" + q + "</b>.</p>"); }
        }
      },
      {
        id: 29, unit: "중3-1 · 이차함수", title: "최댓값과 최솟값",
        intro: "포물선의 꼭짓점이 최댓값 또는 최솟값이 되는 지점이에요.",
        figure:
          '<svg viewBox="0 0 240 180" width="240" role="img" aria-label="최솟값">' +
          '<line x1="20" y1="150" x2="220" y2="150" stroke="#c6cfe0" stroke-width="1.5"/>' +
          '<line x1="120" y1="15" x2="120" y2="165" stroke="#c6cfe0" stroke-width="1.5"/>' +
          '<path d="M 45 40 Q 120 220 195 40" fill="none" stroke="#3b6ef5" stroke-width="3"/>' +
          '<circle cx="120" cy="135" r="3.5" fill="#e0662a"/></svg>',
        concept:
          '<ul><li>$a>0$(∪)이면 꼭짓점에서 <b>최솟값</b>.</li>' +
          '<li>$a<0$(∩)이면 꼭짓점에서 <b>최댓값</b>. 값은 $q$.</li></ul>',
        key: "$a>0$이면 최솟값, $a<0$이면 최댓값 (값은 $q$).",
        gen: {
          easy: function (r) { var c = -ri(r, 1, 9);
            return NEG("이차함수 $y = x^2 " + (c >= 0 ? "+ " + c : "− " + (-c)) + "$ 의 최솟값은?", c,
              "<p>꼭짓점 $(0, " + c + ")$, 아래로 볼록이므로 최솟값 <b>" + c + "</b>.</p>"); },
          hard: function (r) { var p = ri(r, 1, 6), q = ri(r, 1, 9);
            return N("이차함수 $y = -(x-" + p + ")^2 + " + q + "$ 의 최댓값은?", q,
              "<p>위로 볼록, 꼭짓점 $(" + p + ", " + q + ")$ → 최댓값 <b>" + q + "</b>.</p>"); }
        }
      },

      /* ===== 9단원 · 삼각비 ===== */
      {
        id: 30, unit: "중3-2 · 삼각비", title: "삼각비의 뜻",
        intro: "직각삼각형에서 한 예각 기준 변의 비가 삼각비(sin·cos·tan)예요.",
        figure:
          '<svg viewBox="0 0 240 180" width="240" role="img" aria-label="삼각비">' +
          '<polygon points="40,150 200,150 200,40" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2.5"/>' +
          '<rect x="182" y="132" width="18" height="18" fill="none" stroke="#3b6ef5" stroke-width="2"/>' +
          '<path d="M 70 150 A 30 30 0 0 0 62 128" fill="none" stroke="#e0662a" stroke-width="2"/>' +
          '<text x="52" y="145" font-size="14" fill="#e0662a">A</text></svg>',
        concept:
          '<ul><li>$\\sin A=\\dfrac{높이}{빗변}$, $\\cos A=\\dfrac{밑변}{빗변}$, $\\tan A=\\dfrac{높이}{밑변}$.</li></ul>',
        key: "sin=높이/빗변, cos=밑변/빗변, tan=높이/밑변.",
        gen: {
          easy: function (r) { var t = pick(r, TRIPLES); var opp = t[0], adj = t[1], hyp = t[2];
            return FR("직각삼각형에서 기준각 A의 빗변이 " + hyp + ", 높이(대변)가 " + opp + "입니다. $\\sin A$ 를 분수로 나타내면?", opp, hyp,
              "<p>$\\sin A=\\dfrac{높이}{빗변}=" + opp + "/" + hyp + " = $ <b>" + (function(){var g=gcd(opp,hyp);return (opp/g)+"/"+(hyp/g);})() + "</b>.</p>"); },
          hard: function (r) { var t = pick(r, TRIPLES); var opp = t[0], adj = t[1];
            return FR("세 변이 " + t[0] + ", " + t[1] + ", " + t[2] + "인 직각삼각형에서 밑변 " + adj + ", 높이 " + opp + "일 때 $\\tan A$ 를 분수로 나타내면?", opp, adj,
              "<p>$\\tan A=\\dfrac{높이}{밑변}=" + opp + "/" + adj + " = $ <b>" + (function(){var g=gcd(opp,adj);return (opp/g)+"/"+(adj/g);})() + "</b>.</p>"); }
        }
      },
      {
        id: 31, unit: "중3-2 · 삼각비", title: "특수한 각의 삼각비",
        intro: "30°, 45°, 60° 의 삼각비 값을 외워두면 편해요.",
        figure:
          '<svg viewBox="0 0 300 120" width="300" role="img" aria-label="특수각 표">' +
          '<rect x="6" y="10" width="288" height="100" rx="10" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2"/>' +
          '<text x="150" y="34" text-anchor="middle" font-size="13" fill="#1b2a4a">sin30=1/2  cos60=1/2  tan45=1</text>' +
          '<text x="150" y="60" text-anchor="middle" font-size="13" fill="#1b2a4a">sin45=cos45=√2/2</text>' +
          '<text x="150" y="86" text-anchor="middle" font-size="13" fill="#1b2a4a">sin60=cos30=√3/2</text></svg>',
        concept:
          '<ul><li>$\\sin30°=\\cos60°=\\dfrac12$, $\\tan45°=1$.</li>' +
          '<li>$\\sin45°=\\cos45°=\\dfrac{\\sqrt2}{2}$, $\\sin60°=\\cos30°=\\dfrac{\\sqrt3}{2}$.</li></ul>',
        key: "핵심: $\\sin30°=\\cos60°=\\tfrac12$, $\\tan45°=1$.",
        gen: {
          easy: function (r) { var v = pick(r, [["\\sin 30°", "1/2"], ["\\cos 60°", "1/2"], ["\\tan 45°", "1"], ["\\sin 90°", "1"], ["\\cos 90°", "0"], ["\\sin 0°", "0"]]);
            return TXT("$" + v[0] + "$ 의 값은? (분수 또는 정수로 입력)", v[1], [v[1]],
              "<p>$" + v[0] + " = $ <b>" + v[1] + "</b>.</p>"); },
          hard: function (r) { var v = pick(r, [["\\tan 45° + \\cos 60°", "3/2"], ["\\sin 30° + \\cos 60°", "1"], ["\\tan 45° - \\sin 30°", "1/2"], ["\\sin 90° + \\cos 90°", "1"], ["\\cos 60° + \\sin 90°", "3/2"]]);
            return TXT("$" + v[0] + "$ 의 값은? (분수 또는 정수)", v[1], [v[1]],
              "<p>특수각 값을 대입하면 $" + v[0] + " = $ <b>" + v[1] + "</b>.</p>"); }
        }
      },
      {
        id: 32, unit: "중3-2 · 삼각비", title: "삼각비의 활용",
        intro: "삼각비로 재기 어려운 높이·거리를 구할 수 있어요.",
        figure:
          '<svg viewBox="0 0 240 170" width="240" role="img" aria-label="삼각비 활용">' +
          '<polygon points="40,140 200,140 200,50" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2.5"/>' +
          '<rect x="182" y="122" width="18" height="18" fill="none" stroke="#3b6ef5" stroke-width="2"/></svg>',
        concept:
          '<ul><li>(높이) = (빗변) × $\\sin A$.</li>' +
          '<li>(높이) = (밑변) × $\\tan A$.</li></ul>',
        key: "높이 = 빗변·sinA = 밑변·tanA.",
        gen: {
          easy: function (r) { var hyp = 2 * ri(r, 2, 9); var ans = hyp / 2;
            return N("빗변의 길이가 " + hyp + "이고 기준각이 30°인 직각삼각형에서 높이(기준각의 대변)는?", ans,
              "<p>높이 $= " + hyp + " \\times \\sin30° = " + hyp + " \\times \\dfrac12 = $ <b>" + ans + "</b>.</p>"); },
          hard: function (r) { var base = ri(r, 3, 12); var ans = base;
            return N("밑변의 길이가 " + base + "이고 기준각이 45°인 직각삼각형에서 높이는?", ans,
              "<p>높이 $= " + base + " \\times \\tan45° = " + base + " \\times 1 = $ <b>" + ans + "</b>.</p>"); }
        }
      },

      /* ===== 10단원 · 원의 성질 ===== */
      {
        id: 33, unit: "중3-2 · 원의 성질", title: "원과 현",
        intro: "중심에서 현에 내린 수선은 그 현을 정확히 반으로 나눠요.",
        figure:
          '<svg viewBox="0 0 200 180" width="200" role="img" aria-label="원과 현">' +
          '<circle cx="100" cy="90" r="70" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2.5"/>' +
          '<line x1="40" y1="120" x2="160" y2="120" stroke="#1b2a4a" stroke-width="2"/>' +
          '<line x1="100" y1="90" x2="100" y2="120" stroke="#e0662a" stroke-width="2"/>' +
          '<rect x="92" y="112" width="8" height="8" fill="none" stroke="#e0662a" stroke-width="1.3"/>' +
          '<circle cx="100" cy="90" r="3" fill="#e0662a"/></svg>',
        concept:
          '<ul><li>중심에서 현에 내린 수선은 현을 <b>이등분</b>.</li>' +
          '<li>(반지름)² = (중심~현 거리)² + (현의 절반)².</li></ul>',
        key: "중심→현의 수선은 현을 이등분. 반지름²=거리²+(현/2)².",
        gen: {
          easy: function (r) { var t = pick(r, TRIPLES); var d = t[0], half = t[1], R = t[2]; var chord = 2 * half;
            return N("반지름이 " + R + "인 원에서 중심으로부터 현까지의 거리가 " + d + "입니다. 이 현의 길이는?", chord,
              "<p>현의 절반 $=\\sqrt{" + R + "^2-" + d + "^2}=" + half + "$. 현 = " + half + "×2 = <b>" + chord + "</b>.</p>"); },
          hard: function (r) { var t = pick(r, TRIPLES); var d = t[0], half = t[1], R = t[2]; var chord = 2 * half;
            return N("반지름이 " + R + "인 원에서 현의 길이가 " + chord + "입니다. 중심에서 이 현까지의 거리는?", d,
              "<p>현의 절반 " + half + ". 거리 $=\\sqrt{" + R + "^2-" + half + "^2}=$ <b>" + d + "</b>.</p>"); }
        }
      },
      {
        id: 34, unit: "중3-2 · 원의 성질", title: "원의 접선",
        intro: "원에 한 점에서 닿는 직선이 접선이에요.",
        figure:
          '<svg viewBox="0 0 220 180" width="220" role="img" aria-label="접선">' +
          '<circle cx="90" cy="90" r="55" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2.5"/>' +
          '<line x1="145" y1="30" x2="145" y2="150" stroke="#1b2a4a" stroke-width="2"/>' +
          '<line x1="90" y1="90" x2="145" y2="90" stroke="#e0662a" stroke-width="2"/>' +
          '<rect x="137" y="82" width="8" height="8" fill="none" stroke="#e0662a" stroke-width="1.3"/></svg>',
        concept:
          '<ul><li>접선은 접점에서 반지름과 <b>수직(90°)</b>.</li>' +
          '<li>원 밖 한 점에서 그은 <b>두 접선 길이는 같다</b>.</li>' +
          '<li>접선 길이 $=\\sqrt{(중심까지 거리)^2-(반지름)^2}$.</li></ul>',
        key: "접선 ⊥ 반지름, 밖의 점에서 두 접선 길이 같음.",
        gen: {
          easy: function (r) { var x = ri(r, 3, 12);
            return N("원 밖의 점 P에서 그은 두 접선의 접점을 A, B라 할 때 PA = " + x + "입니다. PB의 길이는?", x,
              "<p>한 점에서 그은 두 접선의 길이는 같습니다. PB = <b>" + x + "</b>.</p>"); },
          hard: function (r) { var t = pick(r, TRIPLES); var rad = t[0], tan = t[1], OP = t[2];
            return N("반지름이 " + rad + "인 원의 중심 O에서 점 P까지의 거리가 " + OP + "입니다. 점 P에서 원에 그은 접선의 길이는?", tan,
              "<p>접선 ⊥ 반지름 → $\\sqrt{" + OP + "^2-" + rad + "^2}=$ <b>" + tan + "</b>.</p>"); }
        }
      },
      {
        id: 35, unit: "중3-2 · 원의 성질", title: "원주각",
        intro: "같은 호에 대한 원주각은 중심각의 절반이에요.",
        figure:
          '<svg viewBox="0 0 200 190" width="200" role="img" aria-label="원주각">' +
          '<circle cx="100" cy="100" r="75" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2.5"/>' +
          '<line x1="40" y1="145" x2="160" y2="145" stroke="#1b2a4a" stroke-width="2"/>' +
          '<line x1="100" y1="100" x2="40" y2="145" stroke="#e0662a" stroke-width="2"/>' +
          '<line x1="100" y1="100" x2="160" y2="145" stroke="#e0662a" stroke-width="2"/>' +
          '<line x1="100" y1="30" x2="40" y2="145" stroke="#3b6ef5" stroke-width="2"/>' +
          '<line x1="100" y1="30" x2="160" y2="145" stroke="#3b6ef5" stroke-width="2"/></svg>',
        concept:
          '<ul><li>한 호에 대한 <b>원주각 = 중심각의 절반</b>.</li>' +
          '<li>같은 호의 원주각은 모두 같다. 지름에 대한 원주각 = 90°.</li></ul>',
        key: "원주각 = 중심각 ÷ 2. 지름에 대한 원주각 = 90°.",
        gen: {
          easy: function (r) { var c = 2 * ri(r, 15, 80); var ans = c / 2;
            return DEG("한 호에 대한 중심각이 " + c + "°일 때, 그 호에 대한 원주각의 크기는?", ans,
              "<p>원주각 = 중심각 ÷ 2 = " + c + " ÷ 2 = <b>" + ans + "°</b>.</p>"); },
          hard: function (r) { var i = ri(r, 20, 80); var ans = 2 * i;
            return DEG("한 호에 대한 원주각이 " + i + "°일 때, 그 호에 대한 중심각의 크기는?", ans,
              "<p>중심각 = 원주각 × 2 = " + i + " × 2 = <b>" + ans + "°</b>.</p>"); }
        }
      },
      {
        id: 36, unit: "중3-2 · 원의 성질", title: "원에 내접하는 사각형",
        intro: "네 꼭짓점이 모두 원 위에 있는 사각형은 대각의 합이 특별해요.",
        figure:
          '<svg viewBox="0 0 200 190" width="200" role="img" aria-label="내접 사각형">' +
          '<circle cx="100" cy="95" r="75" fill="#eef2fa" stroke="#c6cfe0" stroke-width="2"/>' +
          '<polygon points="60,35 165,80 140,160 40,120" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2.5"/></svg>',
        concept:
          '<ul><li>원에 내접하는 사각형은 <b>마주보는 두 각(대각)의 합이 180°</b>.</li>' +
          '<li>∠A + ∠C = 180°, ∠B + ∠D = 180°.</li></ul>',
        key: "원에 내접하는 사각형 → <b>대각의 합 = 180°</b>.",
        gen: {
          easy: function (r) { var A = ri(r, 80, 140); var ans = 180 - A;
            return DEG("원에 내접하는 사각형 ABCD에서 ∠A = " + A + "°일 때, 마주보는 ∠C의 크기는?", ans,
              "<p>대각의 합 = 180°. 180 − " + A + " = <b>" + ans + "°</b>.</p>"); },
          hard: function (r) { var m = pick(r, [2, 3, 4, 5]); var C = 180 / (m + 1); var ans = m * C;
            return DEG("원에 내접하는 사각형 ABCD에서 ∠A가 마주보는 ∠C의 " + m + "배입니다. ∠A의 크기는?", ans,
              "<p>∠A+∠C=180°, ∠A=" + m + "∠C → " + (m+1) + "∠C=180 → ∠C=" + C + "°. ∠A=<b>" + ans + "°</b>.</p>"); }
        }
      },

      /* ===== 11단원 · 통계 ===== */
      {
        id: 37, unit: "중3-2 · 통계", title: "대푯값 (평균·중앙값·최빈값)",
        intro: "자료 전체를 대표하는 값이 대푯값이에요.",
        figure:
          '<svg viewBox="0 0 260 150" width="260" role="img" aria-label="막대그래프">' +
          '<line x1="30" y1="120" x2="240" y2="120" stroke="#c6cfe0" stroke-width="1.5"/>' +
          '<rect x="50" y="80" width="26" height="40" fill="#3b6ef5"/>' +
          '<rect x="90" y="55" width="26" height="65" fill="#3b6ef5"/>' +
          '<rect x="130" y="35" width="26" height="85" fill="#3b6ef5"/>' +
          '<rect x="170" y="65" width="26" height="55" fill="#3b6ef5"/></svg>',
        concept:
          '<ul><li><b>평균</b> = 총합 ÷ 개수. <b>중앙값</b> = 크기순 한가운데. <b>최빈값</b> = 가장 자주 나오는 값.</li></ul>',
        key: "평균(총합÷개수), 중앙값(가운데), 최빈값(가장 많이).",
        gen: {
          easy: function (r) { var M = ri(r, 4, 10); var list = [M - 4, M - 2, M, M + 2, M + 4];
            return N("자료 " + list.join(", ") + " 의 평균은?", M,
              "<p>합 = " + (M*5) + ", 개수 = 5. 평균 = " + (M*5) + " ÷ 5 = <b>" + M + "</b>.</p>"); },
          hard: function (r) { var s = new Set(); while (s.size < 5) s.add(ri(r, 1, 20)); var arr = Array.from(s); var disp = arr.slice(); for (var i = disp.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var tmp = disp[i]; disp[i] = disp[j]; disp[j] = tmp; } var sorted = arr.slice().sort(function (a, b) { return a - b; }); var med = sorted[2];
            return N("자료 " + disp.join(", ") + " 의 중앙값은?", med,
              "<p>크기순: " + sorted.join(", ") + ". 한가운데(3번째) 값 = <b>" + med + "</b>.</p>"); }
        }
      },
      {
        id: 38, unit: "중3-2 · 통계", title: "산포도 (분산·표준편차)",
        intro: "자료가 평균을 중심으로 얼마나 흩어졌는지 나타내는 값이에요.",
        figure:
          '<svg viewBox="0 0 300 100" width="300" role="img" aria-label="분산">' +
          '<rect x="6" y="12" width="288" height="76" rx="12" fill="#e8f0ff" stroke="#3b6ef5" stroke-width="2"/>' +
          '<text x="150" y="40" text-anchor="middle" font-size="13.5" fill="#1b2a4a">편차 = 변량 − 평균</text>' +
          '<text x="150" y="66" text-anchor="middle" font-size="13.5" fill="#e0662a">분산 = (편차)²의 평균, 표준편차 = √분산</text></svg>',
        concept:
          '<ul><li><b>편차</b> = 변량 − 평균 (합은 항상 0).</li>' +
          '<li><b>분산</b> = (편차)²의 평균, <b>표준편차</b> = $\\sqrt{분산}$.</li></ul>',
        key: "분산 = (편차²)의 평균, 표준편차 = √분산.",
        gen: {
          easy: function (r) { var v = pick(r, [[[-2, -1, 0, 1, 2], 2], [[-4, -2, 0, 2, 4], 8], [[-3, -1, 1, 3], 5], [[-1, -1, 1, 1], 1], [[-2, -2, 2, 2], 4]]); var dev = v[0], ans = v[1];
            return N("어떤 자료의 편차가 " + dev.join(", ") + " 일 때, 이 자료의 분산은?", ans,
              "<p>분산 = (편차 제곱의 합) ÷ 개수 = " + dev.map(function (d) { return d * d; }).join(" + ") + " ÷ " + dev.length + " = <b>" + ans + "</b>.</p>"); },
          hard: function (r) { var d = ri(r, 1, 3); var a = ri(r, 1, 5); var list = [a, a + d, a + 2 * d, a + 3 * d, a + 4 * d]; var ans = 2 * d * d;
            return N("자료 " + list.join(", ") + " 의 분산은?", ans,
              "<p>평균 = " + (a + 2 * d) + ". 편차 " + [-2*d,-d,0,d,2*d].join(", ") + ". 분산 = (" + [4*d*d,d*d,0,d*d,4*d*d].join("+") + ") ÷ 5 = <b>" + ans + "</b>.</p>"); }
        }
      },
      {
        id: 39, unit: "중3-2 · 통계", title: "상관관계",
        intro: "두 자료 사이의 관계를 산점도로 살펴보고 상관관계를 읽어요.",
        figure:
          '<svg viewBox="0 0 220 160" width="220" role="img" aria-label="산점도">' +
          '<line x1="30" y1="130" x2="200" y2="130" stroke="#c6cfe0" stroke-width="1.5"/>' +
          '<line x1="30" y1="20" x2="30" y2="130" stroke="#c6cfe0" stroke-width="1.5"/>' +
          '<circle cx="55" cy="115" r="4" fill="#3b6ef5"/><circle cx="80" cy="100" r="4" fill="#3b6ef5"/>' +
          '<circle cx="100" cy="92" r="4" fill="#3b6ef5"/><circle cx="125" cy="72" r="4" fill="#3b6ef5"/>' +
          '<circle cx="150" cy="58" r="4" fill="#3b6ef5"/><circle cx="175" cy="40" r="4" fill="#3b6ef5"/></svg>',
        concept:
          '<ul><li>한쪽↑ 다른쪽↑ → <b>양의 상관관계</b>(오른쪽 위로).</li>' +
          '<li>한쪽↑ 다른쪽↓ → <b>음의 상관관계</b>(오른쪽 아래로).</li>' +
          '<li>뚜렷한 경향 없으면 상관관계 없음.</li></ul>',
        key: "오른쪽 위로 = 양의 상관, 오른쪽 아래로 = 음의 상관.",
        gen: {
          easy: function (r) { var v = pick(r, ["키가 클수록 몸무게도 늘어나는 경향", "공부 시간이 많을수록 성적이 오르는 경향", "기온이 높을수록 아이스크림 판매량이 느는 경향"]);
            return TXT(v + "이 있어요. 이때 두 자료는 어떤 상관관계일까요? (‘양의 상관관계’ 또는 ‘음의 상관관계’)", "양의 상관관계", ["양의 상관관계", "양의상관관계", "양", "양의"],
              "<p>한쪽이 커질 때 다른 쪽도 커지므로 <b>양의 상관관계</b>입니다.</p>"); },
          hard: function (r) { var v = pick(r, ["산점도에서 점들이 전체적으로 오른쪽 아래로 향하며 모여 있다면", "기온이 높을수록 난방비가 줄어드는 경향이 있다면", "운동량이 많을수록 체지방량이 줄어드는 경향이 있다면"]);
            return TXT(v + " 어떤 상관관계일까요? (‘양의 상관관계’ 또는 ‘음의 상관관계’)", "음의 상관관계", ["음의 상관관계", "음의상관관계", "음", "음의"],
              "<p>한쪽이 커질 때 다른 쪽이 작아지는 경향이므로 <b>음의 상관관계</b>입니다.</p>"); }
        }
      }
    ]
  };
})();
