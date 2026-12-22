(() => {
  // 화면 구성용 예시 데이터. 날짜와 본문은 실제 발행 내역이 아닙니다.
  const posts = [
    [10, '목·어깨', '2026-11-20', '오후만 되면 무거워지는 목, 책상 앞에서 살펴볼 세 가지',
      '오전에는 괜찮았는데 오후 회의가 끝나면 자꾸 뒷목에 손이 가나요? 오늘은 평소 일하는 모습을 옆에서 찍은 사진 한 장으로 시작해 보세요.',
      '화면을 읽을 때 고개가 얼마나 앞으로 나오는지, 마우스를 잡을 때 한쪽 어깨가 올라가는지, 마지막으로 자리에서 일어난 게 언제인지 살펴보세요. 세 가지를 적어두면 어느 작업을 할 때 유독 불편했는지 설명하기 쉽습니다.'],
    [9, '허리·골반', '2026-11-13', '오래 앉아 있다가 일어설 때, 허리가 불편한 순간 기록하기',
      '“오래 앉으면 아파요”라는 말을 조금 더 구체적으로 바꿔 볼까요? 식탁 의자에 앉아 있을 때와 푹신한 소파에서 몸을 일으킬 때의 느낌을 각각 적어보세요.',
      '앉아 있던 시간과 처음 불편해진 순간을 나눠 적습니다. 일어선 뒤 몇 걸음을 걸었을 때 달라진 점도 함께 남겨보세요.'],
    [8, '무릎', '2026-11-06', '계단을 오를 때와 내려갈 때, 무릎의 느낌이 다른가요?',
      '출근길 지하철 계단에서 무릎이 불편했다면 올라갈 때였는지, 내려갈 때였는지 떠올려 보세요. 같은 계단에서도 불편한 순간은 다를 수 있습니다.',
      '발을 디딜 때인지, 다음 계단으로 몸을 옮길 때인지 구분해 보세요. 일상에서 이미 느낀 차이만 적어도 충분합니다.'],
    [7, '팔꿈치·손', '2026-10-30', '손목이 불편했던 하루를 돌아보는 방법',
      '아침에 주전자를 들 때, 출근길에 휴대전화를 잡을 때, 오후에 마우스를 쓸 때처럼 손목을 쓰는 장면을 시간 순서대로 떠올려 보세요.',
      '어느 손으로 무엇을 하고 있었는지, 손목 안쪽과 엄지 쪽 중 어디가 더 불편했는지 기록해 보세요. 자주 반복하는 동작도 자연스럽게 드러납니다.'],
    [6, '발·발목', '2026-10-23', '아침 첫걸음과 저녁 산책, 발뒤꿈치가 불편한 시간',
      '잠자리에서 일어나 첫발을 내딛던 순간과 하루 일과를 마치고 집에 돌아왔을 때를 비교해 보세요. 발의 어느 부분에 불편함이 있었나요?',
      '뒤꿈치 바닥과 발목 뒤쪽을 구분해 적고, 그날 신었던 신발과 걸었던 시간도 함께 기록해 보세요.'],
    [5, '목·어깨', '2026-10-16', '옷을 입을 때 어깨가 불편하다면 어떤 동작이었을까요?',
      '머리 위로 티셔츠를 벗을 때와 재킷 소매에 팔을 넣을 때는 팔이 움직이는 방향이 다릅니다.',
      '어깨가 불편했던 순간을 진료실에서 설명할 때는 팔을 어디까지 올렸는지, 어느 쪽으로 뻗었는지를 일상 동작에 빗대어 이야기해 보세요.'],
    [4, '허리·골반', '2026-10-09', '장거리 운전 전후, 허리와 골반의 변화를 살펴보세요',
      '운전석에 앉을 때부터 불편했는지, 한참 운전한 뒤에 뻐근해졌는지 기억해 보세요.',
      '주차를 마친 뒤 운전 시간과 쉬었던 횟수, 차에서 내릴 때의 느낌을 적어보세요. 같은 거리를 조수석에 앉아 이동했을 때와 비교해도 좋습니다.'],
    [3, '팔꿈치·손', '2026-10-02', '컵을 들 때 느껴지는 팔꿈치 통증, 위치를 말로 표현하기',
      '컵을 잡을 때와 들어 올릴 때 중 어느 순간이 더 불편했나요? 같은 물건을 들어도 손잡이를 잡는 방식은 사람마다 다릅니다.',
      '팔꿈치 안쪽인지 바깥쪽인지, 손목 쪽까지 느낌이 이어졌는지를 나눠 설명해 보세요. “물병 뚜껑을 돌릴 때 바깥쪽이 찌릿했어요”처럼 구체적인 표현이 좋습니다.'],
    [2, '무릎', '2026-09-25', '산책 중 무릎이 불편했던 구간을 기억하는 법',
      '평소 걷는 산책길을 평지와 오르막, 내리막으로 나눠 떠올려 보세요. 유난히 발걸음이 느려졌던 곳이 있었나요?',
      '걸은 거리가 잘 기억나지 않는다면 집 앞에서 공원 입구까지처럼 익숙한 장소를 기준으로 적어보세요. 잠시 쉬고 나서 달라진 점도 덧붙여 보세요.'],
    [1, '발·발목', '2026-09-18', '신발을 바꾼 날, 발이 불편했던 곳을 짚어보세요',
      '새로 산 구두를 신은 날과 평소 운동화를 신은 날을 비교해 보세요. 발가락 사이, 발바닥 앞쪽, 뒤꿈치 중 어느 곳이 불편했나요?',
      '신발을 신은 시간과 실제로 걸은 시간을 구분하고, 신발을 벗은 후에도 불편함이 이어졌는지 적어보세요.']
  ].map(([id, category, date, title, ...body]) => ({id, category, date, title, body}));

  const get = selector => document.querySelector(selector);
  const params = new URLSearchParams(location.search);
  const categories = ['전체', '목·어깨', '허리·골반', '팔꿈치·손', '무릎', '발·발목'];
  const category = categories.includes(params.get('category')) ? params.get('category') : '전체';
  const query = (params.get('q') || '').trim();
  const normalize = value => value.toLowerCase().replace(/[\s·]/g, '');
  const matches = posts.filter(post =>
    (category === '전체' || post.category === category) &&
    normalize([post.title, post.category, ...post.body].join(' ')).includes(normalize(query)));
  const pageSize = 5;
  const pages = Math.ceil(matches.length / pageSize);
  const page = Math.max(1, Math.min(pages, parseInt(params.get('page'), 10) || 1));

  function url({filter = category, search = query, number = page, id} = {}) {
    const target = new URL('columns.html', location.href);
    if (filter !== '전체') target.searchParams.set('category', filter);
    if (search) target.searchParams.set('q', search);
    if (number > 1) target.searchParams.set('page', number);
    if (id) target.searchParams.set('post', id);
    target.hash = 'board';
    return target.href;
  }
  function element(tag, text) {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }
  function option(parent, label, href, active) {
    const a = element('a', label);
    a.href = href;
    if (active) a.setAttribute('aria-current', 'page');
    get(parent).append(a);
  }

  const selected = posts.find(post => post.id === Number(params.get('post')));
  if (selected) {
    get('#column-list').hidden = true;
    get('#column-detail').hidden = false;
    document.title = selected.title + ' | ' + document.title;
    get('.column-meta span').textContent = selected.category;
    get('.column-meta time').textContent = selected.date;
    get('#column-detail h2').textContent = selected.title;
    selected.body.forEach(text => get('#column-body').append(element('p', text)));
    get('.column-back').href = url();
    return;
  }
  categories.forEach(filter => option('#categories', filter, url({filter, number:1}), filter === category));
  const input = get('#column-search input');
  input.value = query;
  get('#column-search').addEventListener('submit', event => {
    event.preventDefault();
    location.href = url({search:input.value.trim(), number:1});
  });
  get('#empty').hidden = matches.length > 0;
  for (const post of matches.slice((page-1)*pageSize, page*pageSize)) {
    const row = document.createElement('li');
    const link = document.createElement('a');
    link.className = 'column-line';
    link.href = url({id:post.id});
    link.append(element('span', post.id), element('span', post.category),
      element('span', post.title), element('time', post.date));
    row.append(link);
    get('#posts').append(row);
  }
  for (let n=1; n<=pages; n++) option('#pages', n, url({number:n}), n===page);
})();
