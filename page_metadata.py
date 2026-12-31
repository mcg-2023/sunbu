"""Apply public page metadata after generating the site."""
from html import escape
from pathlib import Path
import re

SITE = 'https://mcg-2023.github.io/sunbu/'
CLINIC = '선부신의손마취통증의학과의원'
INDEXABLE = False  # Switch on when the clinic opens.
SUMMARIES = {
    'index': '안산 선부역 1번 출구 인근에서 목·어깨, 허리·골반, 손목, 무릎, 발목 통증을 진료합니다. 박애란 대표원장 소개와 진료시간, 오시는 길을 확인하세요.',
    'about': '박애란 대표원장이 안산 선부동에서 진료를 시작한 이유와 환자를 대하는 마음을 전합니다.',
    'doctor': '마취통증의학과 전문의 박애란 대표원장의 학력과 진료 경력, 방송 출연 이력을 소개합니다.',
    'values': '환자의 이야기를 듣는 일부터 치료 방법을 설명하는 과정까지, 진료실에서 지키는 다섯 가지 약속을 소개합니다.',
    'columns': '통증과 일상생활에 관한 건강매거진 글을 모아 볼 수 있습니다.',
    'guide': '첫 방문을 앞둔 분을 위한 초진 안내입니다.',
    'location': '평일과 토요일 진료시간, 점심시간, 접수 마감과 선부역에서 세이브시티 4층까지 오시는 길을 안내합니다.',
    'spaces': '대기 공간과 진료실, 초음파실, 수액실, 물리치료실, 도수치료실을 사진으로 둘러보세요.',
    'equipment': '통증의 원인을 살피고 치료할 때 사용하는 의료장비와 장비별 용도를 소개합니다.',
    'injection': '신통방통주사(근신경회복주사)의 치료 목적과 적용 부위, 스테로이드 사용 원칙을 안내합니다.',
    'autonomic': '자율신경회복주사(SNEPI)의 목적과 진료 과정, 치료 전 상담할 사항을 안내합니다.',
    'manual-therapy': '도수치료의 목적과 치료가 필요한 경우, 근육과 관절의 움직임을 살피는 과정을 소개합니다.',
    'recovery-iv': '기능회복 수액 치료의 목적과 개인별 상태에 따른 진료 과정을 소개합니다.',
    'shockwave': '체외충격파 치료의 원리와 적용 부위, 치료 과정을 알아보세요.',
    'neck-shoulder': '목과 어깨가 아프거나 팔이 저릴 때 관련 질환별 원인, 대표 증상과 치료 방법을 알아보세요.',
    'spine-joint': '허리와 골반 통증, 다리 저림과 관련된 질환별 주요 증상과 치료 방법을 안내합니다.',
    'hand-wrist': '팔꿈치와 손목 통증, 손가락 저림과 관련된 질환별 원인과 증상, 치료 방법을 알아보세요.',
    'knee': '퇴행성 관절염과 반월상연골판 손상 등 무릎 통증을 일으키는 질환의 증상과 치료 방법을 안내합니다.',
    'foot-heel': '발목과 발뒤꿈치가 아플 때 살펴볼 질환별 증상과 치료 방법을 안내합니다.',
}

IMAGE_TEXT = {
    'values-natural-v1.webp': '진료실에서 환자와 상담하는 의료진',
    'shoulder-assessment.webp': '팔을 들어 어깨 움직임을 확인하는 진찰',
    'consultation-care-v1.webp': '환자에게 척추 모형으로 설명하는 의료진',
    'everyday-v1.webp': '물가 산책로를 함께 걷는 두 사람',
    'about-natural-v1.webp': '진료실에서 손으로 통증 부위를 설명하는 환자',
    'doctor-natural-v1.webp': '환자의 이야기를 들으며 진료 내용을 기록하는 의료진',
    'clinic-neck-shoulder-natural-v2.webp': '책상 앞에서 뒷목을 짚는 모습',
    'clinic-spine-joint-natural-v2.webp': '서서 허리를 짚는 모습',
    'clinic-hand-wrist-natural-v2.webp': '손목을 진찰하는 모습',
    'knees.webp': '앉아서 아픈 무릎을 감싸는 모습',
    'clinic-foot-heel-natural-v2.webp': '발목을 진찰하는 모습',
    'focus-0.webp': '목과 어깨 통증 부위',
}


def describe_image(match):
    tag = match[0]
    src = re.search(r'src="([^"]+)"', tag)
    alt = IMAGE_TEXT.get(Path(src[1]).name) if src else None
    return re.sub(r'alt="[^"]*"', f'alt="{alt}"', tag) if alt else tag


def update_pages():
    for slug, summary in SUMMARIES.items():
        path = Path('index.html' if slug == 'index' else f'sub/{slug}.html')
        original = path.read_bytes().decode('utf8')
        nl = '\r\n' if '\r\n' in original else '\n'
        title = re.search(r'<title>(.*?)</title>', original)[1]
        description = escape(f'{CLINIC} | {summary}')
        robots = 'index,follow' if INDEXABLE else 'noindex,nofollow'
        tags = [f'<meta name="robots" content="{robots}">',
                f'<meta name="description" content="{description}">']
        properties = {
            'type': 'website', 'locale': 'ko_KR', 'site_name': CLINIC,
            'title': title, 'description': description, 'url': SITE + ('' if slug == 'index' else path.as_posix()),
            'image': SITE + 'img/logo.png', 'image:alt': CLINIC + ' 로고',
            'image:width': '588', 'image:height': '340',
        }
        tags.extend(f'<meta property="og:{k}" content="{v}">' for k,v in properties.items())
        page = re.sub(r'<meta name="robots"[^>]*>(?:\s*<meta (?:name="description"|property="og:[^"]+")[^>]*>)*',
                      lambda _: nl.join(tags), original, count=1)
        page = re.sub(r'<img\b[^>]*>', describe_image, page)
        # Use the accompanying cause caption, keeping decorative backgrounds silent.
        page = re.sub(r'(<img src="[^"]*/conditions/causes/[^"]+"\s+)alt=""([^>]*>\s*</figure>\s*<div class="condition-context-caption">[^<]*<span[^>]*>[^<]*</span>\s*<p>([^<]+))',
                      lambda m: m[1] + 'alt="' + m[3] + '"' + m[2], page)
        if page != original:
            path.write_bytes(page.encode('utf8'))
