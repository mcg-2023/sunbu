  const phone = "031-401-8282";
  const call = "tel:" + phone.replaceAll("-", "");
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
          h("h2", {id:"visit-title"}, "진료시간 및 오시는 길"),
          h("a", {id:"footer-call-title", href:call, className:"visit-phone"}, phone),
          h("dl", null,
            h("div", null, h("dt", null, "평일"), h("dd", null, "09:00 ~ 19:00")),
            h("div", null, h("dt", null, "토요일"), h("dd", null, "09:00 ~ 14:00 · 점심시간 없이 진료")),
            h("div", null, h("dt", null, "점심시간"), h("dd", null, "13:00 ~ 14:00 (평일)")),
            h("div", null, h("dt", null, "접수 마감"), h("dd", null, "진료 종료 30분 전")),
            h("div", null, h("dt", null, "휴진"), h("dd", null, "일요일 · 공휴일"))
          ),
          h("dl", null,
            h("div", null, h("dt", null, "주소"), h("dd", null, "경기도 안산시 단원구 선부광장로 23, 4층 401호", h("br"), "다이소 안산선부점 건물 4층")),
            h("div", null, h("dt", null, "지하철"), h("dd", null, "서해선 선부역 1번 출구에서 도보 4분")),
            h("div", null, h("dt", null, "버스"), h("dd", null, "주공10단지건너편 정류장 하차", h("br"), "20-1, 21, 34, 62, 70A, 77, 98, 101, 125, 501A, 511, N70A, 320")),
            h("div", null, h("dt", null, "주차"), h("dd", null, "본원 주차 또는 인근 주차장 안내·지원"))
          )
        )
      )
    );
  }

