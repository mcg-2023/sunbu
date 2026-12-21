(() => {
  if (!window.React) {
    return;
  }

  const h = React.createElement;
  const isSubPage = window.location.pathname.replace(/\\/g, "/").includes("/sub/");
  const rootPrefix = isSubPage ? "../" : "";

  const address = "경기도 안산시 단원구 선부광장로 23, 4층 401호 일부(선부동, 세이브시티)";
  const mapQuery = encodeURIComponent(address.split(",")[0]);
  function Visit() {
    const [interactive, setInteractive] = React.useState(false);
    return h("section", {id:"hours", "aria-labelledby":"visit-title"},
      h("div", {className:"visit-layout"},
        h("div", {className:"visit-map"},
          interactive ? h("div", {className:"visit-google"},
            h("iframe", {
              className:"footer-map-frame", title:"선부신의손마취통증의학과의원 구글 지도",
              src:`https://www.google.com/maps?q=${mapQuery}&hl=ko&z=17&output=embed`,
              referrerPolicy:"strict-origin-when-cross-origin", allowFullScreen:true
            }),
            h("div", {className:"map-clinic-name"}, "선부신의손마취통증의학과의원")
          ) : h("img", {src:rootPrefix+"img/visit-map.svg", width:840, height:640,
            alt:"서해선 선부역 1번 출구에서 CU 옆 광장 길을 따라 횡단보도를 건너 왼쪽 선부광장로 23 세이브시티 4층까지의 약도"}),
          h("button", {type:"button", onClick:()=>setInteractive(!interactive)},
            interactive ? "약도 보기" : "지도 보기")
        ),
        h("div", {className:"visit-info"},
          h("h2", {id:"visit-title"}, "편안하게", h("br"), "내원하실 수 있도록", h("br"), "안내합니다."),
          h("dl", null,
            h("div", null, h("dt", null, "주소"), h("dd", null, address)),
            h("div", null, h("dt", null, "지하철"), h("dd", null, "서해선 선부역 1번 출구에서", h("br"), "도보 2분 거리")),
            h("div", null, h("dt", {id:"footer-call-title"}, "전화상담"), h("dd", null, "")),
            h("div", null, h("dt", null, "진료시간"), h("dd", null, ""))
          )
        )
      )
    );
  }

  function Footer() {
    return h(
      "footer",
      { className: "site-footer" },
      h(Visit),
      h(
        "div",
        { className: "footer-business" },
        h(
          "div",
          { className: "inner footer-business-inner" },
          h(
            "a",
            { href: `${rootPrefix}index.html`, className: "footer-logo", "aria-label": "선부신의손마취통증의학과의원 홈" },
            h("img", { src: `${rootPrefix}img/logo_wide.png`, alt: "선부신의손마취통증의학과의원" })
          ),
          h(
            "div",
            { className: "footer-company-text" },
            h("dl", {className:"business-details"},
              [["상호","선부신의손마취통증의학과의원"],["대표자","박애란"],
               ["사업자번호","640-08-03913"],["병원주소",address]].map(([label,value]) =>
                h("div",{key:label},h("dt",null,label),h("dd",null,value)))
            )

          )
        )
      )
    );
  }
  const quickLinkUrls = {
    place: "#", kakao: "#", blog: "#",
  };
  function QuickLinks() {
    // 좁은 화면과 높이가 짧은 화면에서는 토글 뒤에 접어 둔다. 데스크톱에서는 늘 펼쳐 둔다.
    const compactQuery = "(max-width: 920px), (max-height: 760px)";
    const [compact, setCompact] = React.useState(() => window.matchMedia(compactQuery).matches);
    const [open, setOpen] = React.useState(false);
    const navRef = React.useRef(null);
    const toggleRef = React.useRef(null);

    React.useEffect(() => {
      const media = window.matchMedia(compactQuery);
      const update = () => { setCompact(media.matches); setOpen(false); };
      media.addEventListener("change", update);
      return () => media.removeEventListener("change", update);
    }, []);

    // 펼쳤을 때만 본문·푸터가 퀵바 앞에서 끊기도록 body에 표시를 남긴다. 퀵바는 푸터보다
    // 뒤에 붙어서 CSS 선택자로는 앞의 요소에 닿지 못하므로 클래스로 알린다.
    React.useEffect(() => {
      const on = compact && open;
      document.body.classList.toggle("quick-links-open", on);
      return () => document.body.classList.remove("quick-links-open");
    }, [compact, open]);

    React.useEffect(() => {
      if (!compact || !open) return;
      const dismiss = (event) => {
        if (navRef.current && !navRef.current.contains(event.target)) setOpen(false);
      };
      const escape = (event) => {
        if (event.key === "Escape") {
          setOpen(false);
          toggleRef.current?.focus();
        }
      };
      document.addEventListener("pointerdown", dismiss);
      document.addEventListener("keydown", escape);
      return () => {
        document.removeEventListener("pointerdown", dismiss);
        document.removeEventListener("keydown", escape);
      };
    }, [compact, open]);

    const items = [
      { id: "reservation", label: "네이버 예약", icon: "naver_reservation_icon-1.png", href: quickLinkUrls.place, external: true },
      { id: "phone", label: "전화 문의", icon: "phone-color.svg", href: "#footer-call-title" },
      { id: "location", label: "오시는길", icon: "map-pin-color.svg", href: "#hours" },
      { id: "kakao", label: "카카오톡 상담", icon: "free-icon-kakao-talk-2111466.png", href: quickLinkUrls.kakao, external: true },
      { id: "blog", label: "네이버 블로그", icon: "blog.png", href: quickLinkUrls.blog, external: true },
      { id: "top", label: "최상단 이동", icon: "arrow-up.svg" },
    ];

    return h("nav", { className: `quick-links${open ? " is-open" : ""}`, "aria-label": "빠른 안내", ref: navRef },
      h("div", {
        className: "quick-links-panel", id: "quick-links-panel",
        "aria-hidden": compact && !open ? "true" : undefined,
        inert: compact && !open ? "" : undefined,
      },
      items.map((item) => {
        const href = item.href || (item.id === "top" ? "#top" : "#");
        const external = item.external && href !== "#";
        return h("a", {
          key: item.id,
          className: `quick-link quick-link--${item.id}`,
          "aria-label": item.label,
          title: item.label,
          tabIndex: compact && !open ? -1 : undefined,
          href,
          target: external ? "_blank" : undefined,
          rel: external ? "noopener noreferrer" : undefined,
          onClick: href === "#" ? event => event.preventDefault() : undefined,
        },
          h("img", { src: `${rootPrefix}img/icons/${item.icon}`, width: 24, height: 24, alt: "", "aria-hidden": "true" }),
          item.id !== "top" && h("span", null, item.label)
        );
      })),
      h("button", {
        type: "button", className: "quick-links-toggle", ref: toggleRef,
        "aria-label": open ? "빠른 안내 메뉴 닫기" : "빠른 안내 메뉴 열기",
        "aria-expanded": open, "aria-controls": "quick-links-panel",
        onClick: () => setOpen((value) => !value),
      }, h("img", { src: `${rootPrefix}img/logo.png`, alt: "", width: 40, height: 40 }))
    );
  }

  window.ClinicComponents = window.ClinicComponents || {};
  window.ClinicComponents.QuickLinks = QuickLinks;
  window.ClinicComponents.Footer = Footer;
})();
