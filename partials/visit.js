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
