(() => {
  if (!window.React) {
    return;
  }

  const h = React.createElement;
  const isSubPage = window.location.pathname.replace(/\\/g, "/").includes("/sub/");
  const rootPrefix = isSubPage ? "../" : "";

  const address = "경기도 안산시 단원구 선부광장로 23, 4층 401호 일부(선부동, 세이브시티)";
  const mapQuery = encodeURIComponent(address.split(",")[0]);
  const phone = "031-401-8282";
  const call = "tel:" + phone.replaceAll("-", "");
  function TravelItem({title, icon, children}) {
    return h("div", {className:"travel-item"},
      h("svg", {viewBox:"0 0 24 24", fill:"none", stroke:"currentColor", strokeWidth:1.6,
        strokeLinecap:"round", strokeLinejoin:"round", "aria-hidden":true}, h("path", {d:icon})),
      h("div", null, h("h3", null, title), children)
    );
  }
  function Visit() {
    const [mapIndex, setMapIndex] = React.useState(0);
    const [loadGoogle, setLoadGoogle] = React.useState(false);
    function selectMap(index) {
      if (index === 1) setLoadGoogle(true);
      setMapIndex(index);
    }
    function changeMap(event) {
      const next = {ArrowLeft:1-mapIndex, ArrowRight:1-mapIndex, Home:0, End:1}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      selectMap(next);
      event.currentTarget.children[next].focus();
    }
    return h("section", {id:"hours", "aria-labelledby":"visit-title"},
      h("div", {className:"visit-layout"},
        h("div", {className:"visit-map"},
          h("div", {className:"map-tabs", role:"tablist", "aria-label":"지도 선택", onKeyDown:changeMap},
            ["약도 보기", "지도 보기"].map((label, i) =>
              h("button", {
                key:i, id:"map-tab-"+i, type:"button", role:"tab",
                "aria-selected":mapIndex === i, "aria-controls":"map-panel-"+i,
                tabIndex:mapIndex === i ? 0 : -1, onClick:()=>selectMap(i)
              }, label)
            )
          ),
          h("div", {className:"map-viewport"},
            h("div", {id:"map-panel-0", role:"tabpanel", "aria-labelledby":"map-tab-0", hidden:mapIndex !== 0, tabIndex:0},
              h("img", {src:rootPrefix+"img/visit-map.svg", width:840, height:640,
                alt:"서해선 선부역 1번 출구에서 CU 옆 광장 길을 따라 횡단보도를 건너 왼쪽 선부광장로 23 세이브시티 4층까지의 약도"})
            ),
            h("div", {id:"map-panel-1", role:"tabpanel", "aria-labelledby":"map-tab-1", hidden:mapIndex !== 1, className:"visit-google"},
              loadGoogle && h("iframe", {
                className:"footer-map-frame", title:"선부신의손마취통증의학과의원 구글 지도",
                src:`https://www.google.com/maps?q=${mapQuery}&hl=ko&z=17&output=embed`,
                referrerPolicy:"strict-origin-when-cross-origin", allowFullScreen:true
              }),
              h("div", {className:"map-clinic-name"}, "선부신의손마취통증의학과의원")
            )
          )
        ),
        h("div", {className:"visit-info"},
          h("h2", {id:"visit-title"}, "진료시간 및 오시는 길"),
          h("a", {id:"footer-call-title", href:call, className:"visit-phone"}, phone),
          h("dl", null,
            h("div", null, h("dt", null, "평일"), h("dd", null, "09:00 ~ 19:00")),
            h("div", null, h("dt", null, "토요일"), h("dd", null, "09:00 ~ 14:00")),
            h("div", null, h("dt", null, "평일 점심시간"), h("dd", null, "13:00 ~ 14:00")),
            h("div", null, h("dt", null, "토요일 점심시간"), h("dd", null, "없음"))
          ),
          h("div", {className:"visit-notices"},
            h("p", null, "※ 진료 종료 30분전 접수 마감"),
            h("p", null, "※ 일요일 · 공휴일은 휴진입니다.")
          ),
          h("div", {className:"visit-address"},
            h("h3", null, "병원 주소"),
            h("p", null, "경기도 안산시 단원구 선부광장로 23, 세이브시티 4층 401호"),
            h("p", null, "다이소 안산선부점 건물 4층")
          )
        ),
        h("div", {className:"visit-travel", role:"group", "aria-label":"교통 및 주차 안내"},
          h(TravelItem, {title:"지하철", icon:"M8 3h8q3 0 3 3v9q0 3-3 3H8q-3 0-3-3V6q0-3 3-3ZM5 11h14M12 3v8M8 14.5h.5m7 0h.5M9 18l-3 3m9-3 3 3"},
            h("p", null, "서해선 선부역 1번 출구에서 도보 4분")
          ),
          h(TravelItem, {title:"버스", icon:"M7 3h10q3 0 3 3v12H4V6q0-3 3-3ZM4 7h16M4 13h16M7 15.5h1m8 0h1M6 18v3m12-3v3M2 9v2m20-2v2"},
            h("p", null, "주공10단지건너편 정류장 하차"),
            h("details", null, h("summary", null, "버스 노선"),
              h("p", null, "20-1, 21, 34, 62, 70A, 77, 98, 101, 125, 501A, 511, N70A, 320"))
          ),
          h(TravelItem, {title:"주차", icon:"M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM10 17V7h3a3 3 0 0 1 0 6h-3"},
            h("p", null, "본원 주차 또는 인근 주차장 안내·지원")
          )
        )
      )
    );
  }
  function PolicyButton({id, label, children}) {
    const dialog = React.useRef(null);
    return h(React.Fragment, null,
      h("button", {
        type:"button", className:"policy-trigger", "aria-haspopup":"dialog", "aria-controls":id,
        onClick:()=>dialog.current.showModal()
      }, label),
      h("dialog", {
        ref:dialog, id, className:"clinic-policy", "aria-labelledby":id+"-title",
        onClick:event=>{ if (event.target === event.currentTarget) dialog.current.close(); }
      },
        h("div", {className:"policy-heading"},
          h("h2", {id:id+"-title"}, label),
          h("button", {type:"button", "aria-label":"닫기", onClick:()=>dialog.current.close()}, "×")
        ),
        h("div", {className:"policy-content", tabIndex:0}, children)
      )
    );
  }

  function FooterPolicies() {
    return h("div", {className:"clinic-policies"},
      h(PolicyButton, {id:"clinic-fees", label:"비급여항목"},
        h("h3", null, "비급여 진료비 안내"),
        h("p", null, "비급여는 건강보험이 적용되지 않아 환자가 비용을 전액 부담하는 항목입니다."),
        h("p", null, "진료나 검사에 건강보험이 적용되는지, 비용은 얼마인지 궁금하시면 병원으로 문의해 주세요."),
        h("a", {className:"policy-call", href:call}, "비용 문의  ", phone),
        h("a", {className:"policy-source", href:"https://www.hira.or.kr/npay/index.do?pgmid=HIRAA030009000000", target:"_blank", rel:"noopener noreferrer"}, "건강보험심사평가원 비급여 진료비 조회 (새 창)")
      ),
      h(PolicyButton, {id:"clinic-rights", label:"환자권리장전"},
        h("h3", null, "환자의 권리"),
        h("ul", null,
          h("li", null, "누구나 성별, 나이, 종교, 사회적·경제적 여건에 따른 차별 없이 적절한 진료를 받을 수 있습니다."),
          h("li", null, "질병과 치료 방법, 예상되는 효과와 부작용, 비용에 대해 설명을 듣고 질문하며 치료에 동의할지 직접 결정할 수 있습니다."),
          h("li", null, "진료 과정에서 알게 된 건강 정보와 사생활은 보호받습니다."),
          h("li", null, "의료 분쟁이 생기면 한국의료분쟁조정중재원 등에 상담과 조정을 신청할 수 있습니다."),
          h("li", null, "안전한 환경에서 진료받고 환자 안전을 위한 활동에 참여할 수 있습니다.")
        ),
        h("h3", null, "환자의 의무"),
        h("ul", null,
          h("li", null, "증상과 병력, 복용 중인 약 등 건강 정보를 의료진에게 정확히 알리고 치료 계획을 존중합니다."),
          h("li", null, "진료 전에 본인의 신분을 밝히고 다른 사람의 명의로 진료받지 않습니다.")
        )
      )
    );
  }
  function Footer() {
    return h(
      "footer",
      { className: "site-footer" },
      document.getElementById("visit-root") ? ReactDOM.createPortal(h(Visit), document.getElementById("visit-root")) : h(Visit),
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

          ),
          h(FooterPolicies)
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
      { id: "phone", label: "전화 문의", icon: "phone-color.svg", href: call },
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
