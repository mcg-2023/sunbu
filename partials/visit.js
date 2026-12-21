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

