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
