"""Build the homepage from the local reference, preserving supplied logos and subpages."""
from pathlib import Path
from shutil import copy2,copytree
import re,os
os.chdir(Path(__file__).resolve().parent)
base=Path('../yeouido_gitongchan')
def read(path):return (base/path).read_text(encoding='utf-8-sig')
def write(path,s):
    Path(path).parent.mkdir(parents=True,exist_ok=True)
    Path(path).write_text(s.replace('여의도기통찬의원','선부신의손마취통증의학과의원').replace('여의도기통찬','선부신의손').replace('YEOUIDO GITONGCHAN','SHIN’S HAND').replace('GITONGCHAN SPECIAL','SHIN’S HAND SPECIAL').replace('YgtcComponents','ClinicComponents'),encoding='utf8')
for folder in ['vendor','img/icons','fonts/italianno','fonts/nanum-brush-script']:
    copytree(base/folder,folder,dirs_exist_ok=True)
for pattern in ['img/keypoints/*-v2.png','img/pain-system/*-v1.png','img/editorial/*natural*.webp','img/temporary/*.webp','img/circle.png']:
    for f in base.glob(pattern):
        dst=f.relative_to(base)
        dst.parent.mkdir(exist_ok=True)
        copy2(f,dst)
def tone(r,g,b):
    if r==g==b==255:return '#ffffff'
    if (r,g,b) in [(165,133,98),(234,212,184),(230,189,118),(255,225,163),(172,144,105)]:return '#ffd337'
    v=(r+g+b)/3
    return '#ffffff' if v>235 else '#eaf0f8' if v>215 else '#ccd6e4' if v>178 else '#667996' if v>126 else '#425775' if v>87 else '#102449'
def rgba(m):
    r,g,b=map(int,m.group(2,3,4))
    c=tone(r,g,b)
    return m[1]+', '.join(str(int(c[i:i+2],16)) for i in [1,3,5])

def normalize_eyebrows(css):
    # Keep layout exclusions, but drop the reference site's individual heading styles.
    css=css.replace(':not(.condition-eyebrow)', ':not(.eyebrow)')
    css=css.replace('.sub-hero-eyebrow,\n      .sub-section-kicker, .condition-eyebrow, .pain-system-kicker,',
                    '.eyebrow,\n      .sub-section-kicker,')
    css=css.replace(':is(.clinic-kicker, .pain-system-kicker, ', ':is(')
    css=css.replace('.condition-symptoms-copy h2,\n    .condition-symptoms-copy>.condition-eyebrow', '.condition-symptoms-copy h2')
    legacy=r'\.(?:clinic-kicker|pain-system-kicker|sub-hero-eyebrow|condition-eyebrow)\b'
    css=re.sub(r'(?m)^[^{}\n]*'+legacy+r'[^{}\n]*,\n', '', css)
    return re.sub(r'(?m)^[^{}\n]*'+legacy+r'[^{}\n]*\{[^{}]*\}\n\n?', '', css)

for file in ['common','header','style','revision','subpage','conditions','subpage-motion','equipment']:
    path='css/'+file+'.css'
    s=re.sub(r'#([a-fA-F0-9]{6})\b',lambda m:tone(*bytes.fromhex(m[1])),read(path))
    s=re.sub(r'(rgba?\()(\d+),\s*(\d+),\s*(\d+)',rgba,s)
    s=s.replace('Ygitongchan/4.webp','temporary/waiting-room-v1.webp').replace('doctor-main02-no-logo-v1.png','heroes/doctor-natural-v1.webp').replace('logo_back.png','logo.png')
    s=s.replace('Ygitongchan/10.webp','temporary/waiting-room-v1.webp').replace('doc-main-no-logo-v1.png','heroes/doctor-natural-v1.webp')
    s=re.sub(r'\[href="(injection|manual-therapy|shockwave|autonomic|location|doctor)\.html"\]', r'[data-related="\1"]', s)
    write(path,normalize_eyebrows(s))
write('js/layout.js',read('js/layout.js'))
home=read('js/main.js')
start=home.index('(() => {\n  const slider = document.querySelector("[data-clinic-slider]")')
end=home.index('(() => {\n  const track = document.querySelector(".facility-track")',start)
write('js/home.js',home[:start]+home[end:])
head="""<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <title>선부신의손마취통증의학과의원</title>
  <link rel="icon" href="img/logo.png">
"""+''.join(f'  <link rel="stylesheet" href="{path}.css">\n' for path in ['css/reset','css/common','css/header','vendor/aos/aos','css/style','css/revision','css/home','css/director'])+'</head>\n'
s=head+'<body id="top">'+read('index.html').split('<body>')[1].split('  <script src="js/popup.js')[0]+'</body>\n</html>\n'
s=s.replace('js/main.js','js/home.js').replace('?v=20261103-parking2','')
# Prepend the doctor introduction and renumber the original slides.
first_slide = Path('partials/hero-doctor.html').read_text(encoding='utf8').rstrip()
s = s.replace('class="hero-slide is-active"', 'class="hero-slide"', 1)
s = s.replace('fetchpriority="high" decoding="async"', 'decoding="async"', 1)
s = re.sub(r'aria-label="(\d+) / 4"', lambda m: f'aria-label="{int(m[1])+1} / 5"', s)
start = s.index('      <article class="hero-slide"')
s = s[:start] + first_slide + '\n\n' + s[start:]
for a,b in zip(['care-v2','assessment-v1','movement-v1'],['heroes/values-natural-v1','home-hero/shoulder-assessment','temporary/consultation-care-v1']):
    s=s.replace('home-hero/'+a,b)
for i,f in zip([10,22,23,26,24,25],['waiting-room','consultation-room','ultrasound-room','iv-room','physical-therapy-room','manual-therapy-room']):
    s=s.replace(f'Ygitongchan/{i}.webp',f'temporary/{f}-v1.webp')
s=s.replace('doc-main-no-logo-v1.png','heroes/doctor-natural-v1.webp').replace('이동현 대표원장','진료 상담 예시').replace('대표원장 이동현','선부신의손 의료진').replace('여의도기통찬의원이','선부신의손이')
s=s.replace('기통찬 일상','편안한 일상').replace('기통찬이라는 이름에는','선부신의손이라는 이름에는').replace('기통샷주사','통증 주사').replace('스테로이드 없이,','상태에 맞춰,').replace('스테로이드 제로, 걱정까지 덜어낸 치료','환자의 상태를 고려한 치료').replace('스테로이드 제로','맞춤 진료')
s=re.sub(r'<section class="night-care-section".*?</section>\s*','',s,flags=re.S)
s=re.sub(r'    <section class="special-section".*?</section>', '', s, flags=re.S)
s=s.replace('class="facility-section"','class="facility-section" id="facility"')
targets={'about':'principles','values':'director','doctor':'pain-system','spaces':'facility-track'}
s=re.sub(r'href="sub/([\w-]+).html[^"]*"',lambda m:'href="#'+targets.get(m[1],'facility')+'"',s)
s=s.replace('여의도기통찬의원<br>', '선부신의손<br>').replace('여의도기통찬의원 <span>','선부신의손 <span>')
staff = Path('partials/staff.html').read_text(encoding='utf-8-sig')
intro = Path('partials/intro.html').read_text(encoding='utf-8-sig')
s = re.sub(r'    <section class="brand-intro".*?</section>',lambda _: intro + staff,s,flags=re.S)
director = Path('partials/director.html').read_text(encoding='utf-8-sig')
s = re.sub(r'    <section class="director-section".*?</section>',lambda _: director,s,flags=re.S)
s = s.replace('</body>', '  <script src="js/director.js"></script>\n</body>')
clinics = Path('partials/clinics.html').read_text(encoding='utf-8-sig')
s = re.sub(r'    <section class="clinic-section".*?</section>',lambda _: clinics,s,flags=re.S)
s = s.replace('</body>', '  <script src="js/clinics.js"></script>\n</body>')
s=s.replace('class="clinic-kicker"', 'class="eyebrow eyebrow--section" lang="en"')
s=s.replace('class="pain-system-kicker"', 'class="eyebrow eyebrow--section eyebrow--yellow" lang="en"')
s=re.sub(r'    <section [^>]*id="pain-system".*?</section>',lambda _: Path('partials/programs.html').read_text(encoding='utf8').rstrip(),s,flags=re.S)
s=s.replace('href="#facility-track" class="view-more-btn"', 'href="sub/spaces.html" class="view-more-btn"')
s=s.replace('5가지의','5가지').replace('특수치료실','도수치료실')
# The homepage previews show details of each space. The gallery uses wide views.
for i, room in enumerate(('waiting', 'consultation', 'ultrasound', 'iv', 'physical-therapy', 'manual-therapy')):
    s = s.replace(f'img/temporary/{room}-room-v1.webp', f'img/features/rooms-{i}.webp')
s = re.sub(r'(src="img/features/rooms-\d\.webp"[^>]*?)width="\d+"\s+height="\d+"', r'\1width="1440" height="960"', s)
write('index.html',s)
h=read('js/components/Header.js').replace('brandLetter: true,','')
h=re.sub(r'(?m)^ *\{ href: "special\.html",.*\n', '', h)
h=h.replace('logo_wide_reversed.png','logo_wide.png').replace('index.html`, "aria-label"','index.html#top`, "aria-label"')
h=re.sub(r'(?m)^ +\{ href: [^\n]*reservation: true \},\n','',h)
h=h.replace('기능까지 살피는 진료','중점 진료').replace('통증을 회복으로 이끄는 치료','진료 프로그램').replace('찬란한 일상을 위한 진료환경','진료 환경')
h=re.sub(r'    \{ href: "community.html".*?\n','',h)
h=re.sub(r'(?m)^    \{ href: "location\.html",.*$', '    { href: "columns.html", label: "건강칼럼" },', h)
h=re.sub(r'(?m)^ +\{ href: "neuralgia\.html".*\n','',h)
h=h.replace('자율신경 주사치료(SNEPI)','자율신경회복주사(SNEPI)')
h=h.replace('const navHref = (item) => item.external ? item.href : `${subPrefix}${item.href}`;','''const navHref = ({href}) => {
    const page = href.split(".")[0];
    const ids = {about:"intro", doctor:"staff",values:"principles"};
    const home = isSubPage ? "../index.html" : "";
    if (ids[page]) return home + "#" + ids[page];
    return subPrefix + href;
  };''')
# Use the first submenu destination for the label on every screen.
start=h.index('                  isCompact && item.children ? "button" : "a",')
end=h.index('                item.children &&',start)
h=h[:start]+'''                  "a",
                  {
                    id: `site-nav-trigger-${index}`,
                    href: navHref(item.children?.[0] ?? item),
                    className: "main-nav-link",
                    "aria-controls": !isCompact && item.children ? `site-sub-nav-${index}` : undefined,
                    "aria-expanded": !isCompact && item.children ? openSubmenu === index : undefined,
                    "aria-current": !item.children && isCurrent(item.href) ? "page" : undefined,
                    onClick: closeMenus,
                  },
                  item.label
                ),
                isCompact && item.children && h("button", {
                  type: "button",
                  className: "submenu-toggle",
                  "aria-label": item.label + " 하위 메뉴",
                  "aria-controls": `site-sub-nav-${index}`,
                  "aria-expanded": openSubmenu === index,
                  onClick: () => setOpenSubmenu(open => open === index ? null : index),
                }, openSubmenu === index ? "−" : "+"),
'''+h[end:]
write('js/components/Header.js',h)
lines=read('js/components/Footer.js').splitlines(True)
def part(a,b):return ''.join(lines[a-1:b])
visit = Path('partials/visit.js').read_text(encoding='utf-8-sig')
f=part(1,9)+'''  const address = "경기도 안산시 단원구 선부광장로 23, 4층 401호 일부(선부동, 세이브시티)";
  const mapQuery = encodeURIComponent(address.split(",")[0]);
''' +visit+Path('partials/policies.js').read_text(encoding='utf8')+part(523,523)+part(528,530)+'''      h(Visit),
'''+part(588,601)+'''            h("dl", {className:"business-details"},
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
'''+part(666,708)+part(710,712)+part(715,716)+part(709,709)+part(717,780)
f=f.replace(' (준비 중)','').replace('href: "tel:027827070"','href: "#footer-call-title"').replace('map-pin-color.svg", href: quickLinkUrls.place, external: true','map-pin-color.svg", href: "#hours"').replace('logo_back.png','logo.png')
start=f.index('        const unavailable =')
end=f.index('          h("img", { src:',start)
f=f[:start]+'''        const href = item.href || (item.id === "top" ? "#top" : "#");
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
'''+f[end:]
f=f.replace('href: "#footer-call-title"', 'href: call')
f=f.replace('      h(Visit),','      document.getElementById("visit-root") ? ReactDOM.createPortal(h(Visit), document.getElementById("visit-root")) : h(Visit),')
write('js/components/Footer.js',f)
