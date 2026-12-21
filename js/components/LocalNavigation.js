(() => {
  if (!window.React) {
    return;
  }

  const h = React.createElement;
  const navigationGroups = {
    treatment: {
      label: "중점 진료",
      items: [
        { href: "neck-shoulder.html", label: "목·어깨" },
        { href: "spine-joint.html", label: "허리·골반" },
        { href: "hand-wrist.html", label: "팔꿈치·손" },
        { href: "knee.html", label: "무릎" },
        { href: "foot-heel.html", label: "발·발목" },
      ],
    },
  };

  // 메뉴가 잘릴 때 더 있는 쪽을 가리키는 꺾쇠. 스크롤바를 숨겨 둔 화면에서는
  // 옆으로 쓸어 넘길 수 있다는 것이 드러나지 않는다.
  const chevron = (direction) => h(
    "svg",
    {
      width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
      strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", focusable: "false",
    },
    h("path", { d: direction === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6" })
  );

  function LocalNavigation({ group }) {
    const navigation = navigationGroups[group];
    const currentPage = window.location.pathname.split("/").pop();
    const [currentHash, setCurrentHash] = React.useState(() => window.location.hash || "#c-arm");
    const isCurrent = (href) => {
      const [page, hash] = href.split("#");
      return page === currentPage && (!hash || `#${hash}` === currentHash);
    };
    const listRef = React.useRef(null);
    const [more, setMore] = React.useState({ left: false, right: false });
    React.useEffect(() => {
      const syncHash = () => setCurrentHash(window.location.hash || "#c-arm");
      window.addEventListener("hashchange", syncHash);
      return () => window.removeEventListener("hashchange", syncHash);
    }, []);
    React.useEffect(() => {
      const list = listRef.current;
      const active = list?.querySelector('[aria-current="page"]');
      if (list && active) {
        list.scrollLeft = Math.max(0, active.offsetLeft - list.offsetLeft - (list.clientWidth - active.clientWidth) / 2);
      }
    }, [group, currentPage, currentHash]);

    // 가운데 맞추기가 끝난 뒤에 재어야 스크롤 위치가 반영된다.
    React.useEffect(() => {
      const list = listRef.current;
      if (!list) {
        return undefined;
      }
      const measure = () => {
        const slack = list.scrollWidth - list.clientWidth;
        setMore(slack <= 1
          ? { left: false, right: false }
          : { left: list.scrollLeft > 1, right: list.scrollLeft < slack - 1 });
      };
      measure();
      list.addEventListener("scroll", measure, { passive: true });
      window.addEventListener("resize", measure);
      // 글꼴이 늦게 적용되면 글자 폭이 달라져 잘리는 여부도 바뀐다.
      document.fonts?.ready.then(measure).catch(() => {});
      const observer = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null;
      observer?.observe(list);
      return () => {
        list.removeEventListener("scroll", measure);
        window.removeEventListener("resize", measure);
        observer?.disconnect();
      };
    }, [group, currentPage, currentHash]);

    if (!navigation) {
      return null;
    }

    return h(
      "nav",
      { className: `sub-local-nav sub-local-nav--${group}`, "aria-label": `${navigation.label} 세부 메뉴` },
      h(
        "div",
        {
          className: [
            "inner sub-local-nav-inner",
            more.left ? "has-more-left" : "",
            more.right ? "has-more-right" : "",
          ].filter(Boolean).join(" "),
        },
        h("span", { className: "sub-local-nav-cue sub-local-nav-cue--left", "aria-hidden": "true" },
          chevron("left")),
        h("span", { className: "sub-local-nav-cue sub-local-nav-cue--right", "aria-hidden": "true" },
          chevron("right")),
        h(
          "ul",
          { ref: listRef },
          navigation.items.filter(item => currentPage !== "equipment.html" || item.href !== "spaces.html").map((item) =>
            h(
              "li",
              { key: `${item.href}-${item.label}` },
              h(
                "a",
                {
                  href: item.href,
                  className: isCurrent(item.href) ? "is-active" : "",
                  "aria-current": isCurrent(item.href) ? "page" : undefined,
                },
                item.label
              )
            )
          )
        )
      )
    );
  }

  window.ClinicComponents = window.ClinicComponents || {};
  window.ClinicComponents.LocalNavigation = LocalNavigation;
})();
