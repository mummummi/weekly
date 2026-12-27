/* 방문 통계 (GoatCounter · 쿠키 없음)
   - 숫자는 통계 사이트에 로그인한 사람만 봐요. 이 사이트 화면에는 아무것도 보이지 않아요.
   - 보내는 것: 페이지 주소와 제목, 들어온 사이트 이름, 화면 너비. 입력한 내용은 보내지 않아요.
   - 학생 명단을 다루는 grade·classes·mask 페이지에는 이 파일을 넣지 않아요.
     그 도구들과 다른 저장소의 도구는 메인 화면에서 '열기'를 누른 횟수로만 세요. */
(() => {
  const CODE = "mummummi"; // GoatCounter 사이트 코드 (https://코드.goatcounter.com). 비어 있으면 아무것도 세지 않아요.
  const HOME = "/weekly/";
  const UNCOUNTED = /^\/weekly\/(grade|classes|mask)\//;

  if (!CODE || location.hostname !== "mummummi.github.io" || window !== window.top) return;

  const send = data => {
    const q = new URLSearchParams({ ...data, s: screen.width, b: navigator.webdriver ? 153 : 0, rnd: Math.random().toString(36).slice(2, 7) });
    const url = `https://${CODE}.goatcounter.com/count?${q}`;
    try { if (navigator.sendBeacon && navigator.sendBeacon(url)) return; } catch (e) {}
    new Image().src = url;
  };

  /* 페이지 보기: 주소의 ?뒤는 학습 게임 종류(g)만 남겨요 */
  const view = () => {
    const g = new URLSearchParams(location.search).get("g");
    const path = location.pathname.replace(/index\.html$/, "") + (/^[\w-]{1,30}$/.test(g || "") ? "?g=" + g : "");
    let from = "";
    try { const u = new URL(document.referrer); if (u.host !== location.host) from = u.origin; } catch (e) {}
    send({ p: path, t: document.title, r: from });
  };
  if (document.visibilityState === "visible") view();
  else document.addEventListener("visibilitychange", function f() {
    if (document.visibilityState !== "visible") return;
    document.removeEventListener("visibilitychange", f); view();
  });

  /* 메인 화면에서 도구 열기: 스스로 세지 못하는 도구만 */
  if (location.pathname.replace(/index\.html$/, "") !== HOME) return;
  const click = e => {
    if (e.type === "auxclick" && e.button !== 1) return;
    const a = e.target.closest && e.target.closest("a.open, a.teacher, a.pencil, #qrOpen");
    if (!a || !a.href) return;
    const u = new URL(a.href);
    if (u.host === location.host && u.pathname.startsWith(HOME) && !UNCOUNTED.test(u.pathname)) return;
    const box = a.closest(".tile, .cut");
    const name = box ? box.querySelector("h3, .say") : a.querySelector(".bd");
    send({ e: true, p: "open/" + u.host + u.pathname, t: "열기: " + (name ? name.textContent.trim() : u.host + u.pathname) });
  };
  document.addEventListener("click", click, true);
  document.addEventListener("auxclick", click, true);
})();
