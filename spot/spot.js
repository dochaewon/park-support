// 링크의 # 뒤에 든 값만 읽어 보여준다. 어디에도 보내거나 저장하지 않는다.
(() => {
  const ko = document.documentElement.lang === "ko";
  const $ = (id) => document.getElementById(id);

  function show() {
    const q = new URLSearchParams(location.hash.slice(1));
    const get = (key, max) => (q.get(key) || "").trim().slice(0, max);
    const floor = get("f", 12);
    $("found").hidden = !floor;
    $("empty").hidden = !!floor;
    if (!floor) return;

    const spot = get("s", 30);
    $("floor").textContent = floor;
    $("spot").textContent = q.get("n") !== "1" ? spot : ko ? spot + "번" : "No. " + spot;
    $("spot").hidden = !spot;

    const place = get("p", 40);
    $("place").textContent = place;
    $("place").hidden = !place;

    const at = Number(q.get("t")) * 1000;
    const known = at > 1.7e12 && at < Date.now() + 864e5;
    $("time").hidden = !known;
    if (known) {
      const lang = ko ? "ko" : "en";
      const when = new Intl.DateTimeFormat(lang, { month: "long", day: "numeric", hour: "numeric", minute: "2-digit" }).format(at);
      const minutes = Math.max(0, Math.round((Date.now() - at) / 6e4));
      const ago = new Intl.RelativeTimeFormat(lang);
      const text = minutes < 1 ? (ko ? "방금" : "just now")
        : minutes < 60 ? ago.format(-minutes, "minute")
        : minutes < 2880 ? ago.format(-Math.floor(minutes / 60), "hour")
        : ago.format(-Math.floor(minutes / 1440), "day");
      $("time").textContent = ko ? `${when}에 주차 (${text})` : `Parked ${when} (${text})`;
    }

    // 숫자 두 개일 때만 지도 링크를 만든다. 다른 주소로는 절대 이어지지 않는다.
    const m = /^(-?\d{1,2}(?:\.\d+)?),(-?\d{1,3}(?:\.\d+)?)$/.exec(q.get("ll") || "");
    const ok = m && Math.abs(+m[1]) <= 90 && Math.abs(+m[2]) <= 180;
    $("maps").hidden = !ok;
    if (ok) $("maps").href = `https://maps.apple.com/?daddr=${m[1]},${m[2]}&dirflg=w`;
  }

  addEventListener("hashchange", show);
  show();
})();
