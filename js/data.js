/* 포켓티비 — 콘텐츠 데이터 (테이프, 방, 행동, 상점, 대사) */
window.PT = window.PT || {};


/* 옷: 캐릭터 위에 덧그리는 장식 (모양은 sprites.js의 accessory) */
PT.OUTFITS = {
  none:   { name: '기본' },
  ribbon: { name: '분홍 리본' },
  scarf:  { name: '빨간 목도리' },
  hat:    { name: '털모자' },
  pajama: { name: '잠옷' },
  apron:  { name: '앞치마' },
  flower: { name: '꽃 머리핀' }
};

/* ── 행동 ───────────────────────────────────────────────
   spot: 방 안의 가구 위치 키 / prop: 손에 든 소품 / trait: 성격 형성 */
PT.ACTS = {
  wake:    { label: '기상', spot: 'bed', anim: 'hop', lines: ['으음… 잘 잤다!', '좋은 아침이야. 오늘도 잘 부탁해.'] },
  eat:     { label: '식사', spot: 'table', prop: 'bowl', trait: 'cook', lines: ['냠냠, 맛있다!', '밥 먹는 시간이 제일 좋아.', '배부르다~'] },
  read:    { label: '혼자 책 읽기', spot: 'shelf', prop: 'book', trait: 'read', lines: ['이 책 진짜 재밌어.', '한 장만 더 읽을래.', '주인공이 너무 멋져.'] },
  knit:    { label: '뜨개질', spot: 'sofa', prop: 'yarn', trait: 'knit', lines: ['한 코, 두 코…', '목도리가 거의 다 됐어!', '실이 엉키면 안 돼.'] },
  nap:     { label: '낮잠 자기', spot: 'bed', prop: 'sleep', trait: 'rest', lines: ['음냐…', '조금만 누워 있을래.'] },
  sleep:   { label: '쿨쿨 자는 중', spot: 'bed', prop: 'sleep', trait: 'rest', lines: ['Zzz…', '잘 자. 내일도 여기 있을게.'] },
  work:    { label: '책상에서 일하기', spot: 'desk', prop: 'laptop', trait: 'work', lines: ['같이 힘내 보자.', '이 메일만 보내고…', '거의 다 했어!'] },
  study:   { label: '책상에서 공부하기', spot: 'desk', prop: 'book', trait: 'work', lines: ['이 문제 어렵다…', '집중, 집중!', '필기 깔끔하게 해야지.'] },
  coffee:  { label: '커피 마시기', spot: 'table', prop: 'cup', trait: 'work', lines: ['한 잔 마시고 하자.', '향이 좋다.'] },
  stretch: { label: '스트레칭', anim: 'hop', lines: ['어깨 한 번 돌려 볼까?', '쭈욱~ 시원하다!', '오래 앉아 있었으니까 좀 움직이자.'] },
  window:  { label: '창밖 바라보기', spot: 'window', lines: ['오늘은 구름이 예쁘다.', '저기 새가 날아가.', '바람이 살랑살랑.'] },
  water:   { label: '화분에 물 주기', spot: 'plant', prop: 'water', lines: ['쑥쑥 자라라.', '새 잎이 났어!'] },
  roll:    { label: '침대에서 뒹굴기', spot: 'bed', trait: 'rest', lines: ['데굴데굴~', '아무것도 안 하는 게 제일 좋아.'] },
  tea:     { label: '따뜻한 차 마시기', spot: 'table', prop: 'cup', trait: 'rest', lines: ['후후, 따뜻해.', '차 한 잔의 여유.'] },
  rain:    { label: '빗소리 듣기', spot: 'window', trait: 'rest', lines: ['톡톡 소리가 좋아.', '비 오는 날엔 마음이 차분해져.'] },
  moon:    { label: '달 구경', spot: 'window', lines: ['달이 동그랗다.', '별도 하나 보여.'] },
  walk:    { label: '산책하기', anim: 'walk', trait: 'walk', lines: ['바람이 시원해!', '저기까지 가 보자.', '발걸음이 가벼워.'] },
  flower:  { label: '꽃 구경', spot: 'flower', prop: 'flower', trait: 'walk', lines: ['이 꽃 이름이 뭘까?', '향기 좋다~'] },
  acorn:   { label: '도토리 줍기', spot: 'tree', prop: 'acorn', trait: 'walk', lines: ['도토리 찾았다!', '다람쥐한테 하나 남겨 줘야지.'] },
  cook:    { label: '요리하기', spot: 'stove', prop: 'pan', trait: 'cook', lines: ['보글보글~', '간을 볼까? 음, 딱 좋아!'] },
  cake:    { label: '케이크 먹기', spot: 'table', prop: 'cake', trait: 'cook', lines: ['딸기 케이크 최고!', '한 입만 줄까?'] },
  clean:   { label: '방 정리', prop: 'broom', lines: ['먼지야 사라져라!', '깨끗해지니까 기분 좋다.'] },
  music:   { label: '음악 듣기', spot: 'radio', prop: 'note', trait: 'rest', lines: ['이 노래 좋다~', '흥얼흥얼♪'] },
  fish:    { label: '어항 구경', spot: 'fishbowl', trait: 'read', lines: ['뻐끔뻐끔.', '물고기가 날 보고 있어!'] },
  lamp:    { label: '스탠드 아래서 쉬기', spot: 'lamp', trait: 'rest', lines: ['불빛이 포근해.'] },
  snowman: { label: '눈사람 만들기', spot: 'tree', prop: 'snowball', trait: 'walk', lines: ['눈사람 코는 당근으로!', '손이 시려도 재밌어.'] },
  petal:   { label: '꽃잎 줍기', prop: 'flower', trait: 'walk', lines: ['꽃잎이 눈처럼 내려.', '이거 책갈피로 쓸래.'] },
  swim:    { label: '파도 구경', spot: 'sea', trait: 'walk', lines: ['파도 소리 들려?', '모래가 따뜻해.'] },
  stars:   { label: '별 보기', spot: 'telescope', prop: 'star', lines: ['저건 무슨 별자리야?', '소원 빌었어. 비밀이야.'] },
  party:   { label: '축하 파티', spot: 'table', prop: 'cake', anim: 'hop', lines: ['오늘은 우리의 날이야!', '촛불 같이 끄자!'] },
  sight:   { label: '여행지 둘러보기', anim: 'walk', trait: 'walk', lines: ['우와, 처음 와 봐!', '사진 찍어 줘!'] },
  handstand: { label: '물구나무서기', anim: 'hop', rare: true, lines: ['짜잔! 이거 봤어?', '비밀 특기야!'] }
};

PT.TRAITS = {
  read: { name: '지적인', act: '독서' }, knit: { name: '섬세한', act: '뜨개질' },
  play: { name: '활발한', act: '놀이' }, rest: { name: '느긋한', act: '휴식' },
  walk: { name: '호기심 많은', act: '산책' }, work: { name: '성실한', act: '업무·공부' },
  pet: { name: '다정한', act: '쓰다듬기' }, cook: { name: '먹는 것을 좋아하는', act: '요리·식사' }
};
PT.TRAIT_LINES = {
  read: ['오늘 읽은 책 얘기 들어 볼래?', '책갈피를 어디 뒀더라…'],
  knit: ['너한테 줄 장갑 뜨는 중이야.', '실 색깔 고르는 게 제일 어려워.'],
  play: ['놀자! 놀자!', '공 어디 있지?'],
  rest: ['천천히 해도 괜찮아.', '하품 나온다~'],
  walk: ['저기엔 뭐가 있을까?', '오늘 새로운 길로 가 볼까?'],
  work: ['할 일 목록 다 지웠어!', '오늘도 성실하게!'],
  pet: ['네 손 따뜻해.', '옆에 있어 줘서 고마워.'],
  cook: ['저녁은 뭐 먹을까?', '배에서 꼬르륵 소리 났어.']
};

/* ── 방 ───────────────────────────────────────────────── */
PT.ROOMS = {
  home:   { wall: '#FFD6EC', floor: '#9A86E0', spots: { window: { x: 38, b: 30 }, shelf: { x: 100, b: 26 }, plant: { x: 150, b: 34 }, bed: { x: 236, b: 86 }, sofa: { x: 236, b: 86 }, table: { x: 96, b: 22 }, radio: { x: 60, b: 24 }, fishbowl: { x: 186, b: 26 }, lamp: { x: 6, b: 28 } } },
  office: { wall: '#C4E4FF', floor: '#6A86E0', spots: { desk: { x: 214, b: 30 }, table: { x: 104, b: 30 }, window: { x: 38, b: 30 } } },
  rainy:  { wall: '#A8A4E8', floor: '#6A5AB8', rain: true, spots: { window: { x: 50, b: 30 }, table: { x: 172, b: 52 }, bed: { x: 240, b: 84 } } },
  night:  { wall: '#3A2E7A', floor: '#241C55', spots: { bed: { x: 220, b: 84 }, window: { x: 40, b: 30 } } },
  park:   { wall: '#9FD8F0', floor: '#5E9A48', grass: true, spots: { tree: { x: 40, b: 26 }, flower: { x: 150, b: 22 }, sofa: { x: 238, b: 30 }, bed: { x: 238, b: 30 } } },
  cafe:   { wall: '#E8C9A0', floor: '#7A5236', spots: { window: { x: 30, b: 30 }, table: { x: 170, b: 30 }, shelf: { x: 250, b: 28 } } },
  living: { wall: '#D9A88C', floor: '#6A4430', spots: { sofa: { x: 210, b: 40 }, window: { x: 40, b: 28 }, table: { x: 130, b: 24 } } },
  study:  { wall: '#A8B8C8', floor: '#5E4A3A', spots: { desk: { x: 200, b: 30 }, shelf: { x: 40, b: 28 }, table: { x: 120, b: 28 } } },
  kitchen:{ wall: '#F0E2C0', floor: '#9A7A58', tiles: true, spots: { stove: { x: 44, b: 26 }, table: { x: 196, b: 28 }, window: { x: 120, b: 28 } } },
  snow:   { wall: '#C8D4E4', floor: '#F4F7FB', snowFloor: true, snowfall: true, spots: { tree: { x: 200, b: 22 }, window: { x: 60, b: 24 } } },
  blossom:{ wall: '#FBD8E4', floor: '#C8A070', petals: true, spots: { tree: { x: 60, b: 26 }, flower: { x: 180, b: 22 } } },
  beach:  { wall: '#8FD0F0', floor: '#EED7A0', sand: true, spots: { sea: { x: 70, b: 30 }, table: { x: 210, b: 26 } } },
  party:  { wall: '#F7D9A8', floor: '#C8783A', spots: { table: { x: 150, b: 30 } } },
  roof:   { wall: '#141830', floor: '#5A5E6E', stars: true, spots: { telescope: { x: 196, b: 30 }, window: { x: 60, b: 30 } } },
  station:{ wall: '#B8C8B0', floor: '#8A8A90', spots: { table: { x: 200, b: 28 } } },
  mountain:{ wall: '#A8D8F0', floor: '#7AA858', grass: true, spots: { tree: { x: 230, b: 26 } } },
  citynight:{ wall: '#1E2240', floor: '#3A3A48', stars: true, spots: { window: { x: 120, b: 30 } } }
};

/* ── 테이프 ───────────────────────────────────────────
   mode: infinite(무한) · timed(시간 설정) · schedule(일정 연동) · condition(조건 연동) · story(스토리) · pomodoro */
PT.MODE_NAMES = { infinite: '무한 재생형', timed: '시간 설정형', schedule: '일정 연동형', condition: '조건 연동형', story: '스토리형', pomodoro: '시간 설정형 · 포모도로' };

PT.TAPES = [
  { id: '01', name: '모모의 하루', kind: '기본', mode: 'infinite', life: true, room: 'home', acts: ['window', 'read', 'water', 'roll', 'tea', 'stretch'], sound: 'birds', link: '실제 시간',
    desc: '식사하고 놀고 잠드는 평범한 하루. 시간에 맞춰 모모가 알아서 생활해요', place: '우리 집', reward: '기본 가구', unlock: { t: 'basic' },
    label: { cls: 'l-grid', font: 'Gaegu', size: 21, weight: 700, color: '#D6338A', sleeve: '#1A1A2A', code: 'E-180' } },
  { id: '02', name: '같이 일하기', kind: '기본', mode: 'schedule', until: 'off', room: 'office', acts: ['work', 'work', 'coffee', 'stretch', 'work'], sound: 'keys', link: '출퇴근 카운트다운', coins: 30, trait: 'work',
    desc: '출퇴근 시간에 맞춰 책상 앞에서 함께 일해요. 퇴근 시간이 되면 끝나요', place: '사무실', reward: '퇴근 30코인', unlock: { t: 'basic' },
    start: '오늘도 같이 힘내 보자!', end: '퇴근이다! 오늘 정말 수고했어.',
    label: { cls: 'l-cream', font: 'Black Han Sans', size: 18, color: '#3D6FD8', sleeve: '#F7EED6', code: 'T-120 SP', tabs: ['#E8862A', '#5E8A5A'] } },
  { id: '03', name: '비 오는 날', kind: '기본', mode: 'condition', cond: 'rain', room: 'rainy', acts: ['rain', 'tea', 'nap'], sound: 'rain', link: '실제 날씨',
    desc: '빗소리를 들으며 창밖을 바라보는 하루. 실제로 비가 오면 저절로 재생돼요', place: '창가', reward: '우산', unlock: { t: 'basic' },
    label: { cls: 'l-grid', font: 'Hi Melody', size: 24, color: '#2F5FA8', sleeve: '#2E44A8', code: 'HP12' } },
  { id: '04', name: '꿈나라', kind: '기본', mode: 'schedule', until: 'wake', room: 'night', acts: ['sleep', 'sleep', 'moon', 'sleep'], sound: 'lullaby', link: '취침 시간',
    desc: '잠옷을 입고 조용히 하루를 마무리해요. 기상 시간이 되면 끝나요', place: '침실', reward: '잠옷', unlock: { t: 'basic' }, outfit: 'pajama',
    start: '이제 잘 시간이야. 오늘 하루도 고마웠어.', end: '좋은 아침! 잘 잤어?',
    label: { cls: 'l-white', font: 'Gamja Flower', size: 24, color: '#7A5CC8', sleeve: '#6A3CB0', code: 'E-180' } },
  { id: '10', name: '주방의 하루', kind: '기본', mode: 'timed', dur: 60, room: 'kitchen', acts: ['cook', 'eat', 'cook', 'eat'], sound: 'kitchen', link: '식사 시간', coins: 10, trait: 'cook',
    desc: '보글보글 요리하고 함께 밥을 먹어요', place: '주방', reward: '10코인', unlock: { t: 'basic' }, outfit: 'apron',
    start: '오늘 메뉴는 비밀이야!', end: '잘 먹었습니다!',
    label: { cls: 'l-cream', font: 'Jua', size: 20, color: '#E8862A', sleeve: '#1A1A2A', code: 'E-120' } },
  { id: '05', name: '공원 산책', kind: '일반', mode: 'timed', dur: 30, room: 'park', acts: ['walk', 'flower', 'walk', 'acorn'], sound: 'wind', link: '산책 시간', coins: 15, trait: 'walk',
    desc: '새로운 장소를 걷고 추억을 남겨요', place: '공원', reward: '15코인', unlock: { t: 'coin', price: 120 },
    start: '신발 신었어! 가자!', end: '오늘 산책 즐거웠어.',
    label: { cls: 'l-white', font: 'Jua', size: 19, color: '#5E8A5A', sleeve: '#2E8A48', code: 'E-120', tab: 'VIDEO' } },
  { id: '06', name: '카페 오후', kind: '일반', mode: 'timed', dur: 30, room: 'cafe', acts: ['coffee', 'read', 'cake', 'window'], sound: 'cafe', link: '휴식 타이머', coins: 10, trait: 'rest',
    desc: '창가 자리에서 느긋한 오후. 휴식 타이머가 끝나면 알려줘요', place: '카페', reward: '10코인', unlock: { t: 'coin', price: 150 },
    label: { cls: 'l-pattern', font: 'Black Han Sans', size: 18, color: '#3D6FD8', sleeve: '#E05A1A', code: 'HP12', tab: 'TMT', pattern: true } },
  { id: '07', name: '함께 뜨개질', kind: '친밀도', mode: 'timed', dur: 60, room: 'living', acts: ['knit', 'knit', 'tea', 'knit'], sound: 'fire', link: '취미 타이머', coins: 15, trait: 'knit',
    desc: '내가 뜨개질할 때 모모도 함께 떠요', place: '거실', reward: '15코인 · 목도리', unlock: { t: 'intimacy', lv: 3 }, gift: 'scarf',
    start: '실 준비 완료! 같이 뜨자.', end: '오늘은 여기까지! 많이 떴다.',
    label: { cls: 'l-grid', font: 'Single Day', size: 21, color: '#D6338A', sleeve: '#F7EED6', code: 'E-180', bar: true } },
  { id: '08', name: '독서 시간', kind: '활동', mode: 'timed', dur: 30, room: 'study', acts: ['read', 'read', 'tea', 'read'], sound: 'none', link: '독서 타이머', coins: 15, trait: 'read',
    desc: '조용히 책장을 넘기는 시간', place: '서재', reward: '15코인', unlock: { t: 'act', act: 'read', n: 12 },
    label: { cls: 'l-cream', font: 'Gowun Batang', size: 18, weight: 700, color: '#5A3B28', sleeve: '#1A1A2A', code: 'T-60' } },
  { id: '09', name: '집중 공부', kind: '일반', mode: 'pomodoro', dur: 25, brk: 5, room: 'study', acts: ['study', 'study', 'study'], breakActs: ['stretch', 'tea'], sound: 'rain', link: '포모도로', coins: 20, trait: 'work',
    desc: '25분 집중, 5분 휴식. 집중을 끝낼 때마다 20코인', place: '독서실', reward: '집중 1회 20코인', unlock: { t: 'coin', price: 100 },
    start: '25분만 집중해 보자!', end: '집중 끝! 잠깐 쉬자.',
    label: { cls: 'l-cream', font: 'Kirang Haerang', size: 22, color: '#5E8A5A', sleeve: '#3A3A4A', code: 'MY TAPE', bar: true } },
  { id: '11', name: '청소하는 날', kind: '일반', mode: 'timed', dur: 20, room: 'home', acts: ['clean', 'clean', 'water', 'clean'], sound: 'none', link: '청소 타이머', coins: 10,
    desc: '같이 방을 정리해요. 20분이면 충분해!', place: '우리 집', reward: '10코인', unlock: { t: 'coin', price: 80 },
    label: { cls: 'l-white', font: 'Do Hyeon', size: 19, color: '#2E8A48', sleeve: '#F25AA3', code: 'T-30' } },
  { id: '12', name: '아무것도 안 하는 날', kind: '일반', mode: 'infinite', room: 'home', acts: ['roll', 'nap', 'window', 'roll', 'music'], sound: 'none', link: '자유 휴식', trait: 'rest',
    desc: '뒹굴뒹굴, 아무 계획 없이 쉬어요', place: '우리 집', reward: '느긋함', unlock: { t: 'coin', price: 80 },
    label: { cls: 'l-grid', font: 'Gamja Flower', size: 18, color: '#7A5CC8', sleeve: '#1A1A2A', code: 'EP' } },
  { id: '13', name: '여행의 추억', kind: '스토리', mode: 'story', link: '특별 이벤트', coins: 30, trait: 'walk',
    desc: '기차를 타고 바다와 산을 지나 집으로 돌아오는 이야기. FF로 다음 장면', place: '여러 곳', reward: '30코인 · 추억', unlock: { t: 'done', tape: '05', n: 3 },
    scenes: [
      { room: 'station', act: 'sight', line: '기차가 들어온다! 우리 여행 시작이야.', sec: 45 },
      { room: 'beach', act: 'swim', line: '바다다! 파도가 발을 간지럽혀.', sec: 60 },
      { room: 'mountain', act: 'walk', line: '정상까지 조금만 더!', sec: 60 },
      { room: 'citynight', act: 'sight', line: '도시 불빛이 별 같아.', sec: 45 },
      { room: 'home', act: 'roll', line: '역시 집이 최고야. 같이 가 줘서 고마워.', sec: 40 }
    ],
    label: { cls: 'l-pattern', font: 'Yeon Sung', size: 20, color: '#2E44A8', sleeve: '#2E44A8', code: 'STORY', pattern: true } },
  { id: 'S1', name: '첫눈', kind: '계절', mode: 'timed', dur: 30, room: 'snow', acts: ['snowman', 'window', 'tea'], sound: 'wind', coins: 10,
    desc: '창밖에 처음 내리는 눈', place: '눈 내린 마당', reward: '털모자', unlock: { t: 'season', key: 'winter' }, gift: 'hat',
    label: { cls: 'l-white', font: 'Gowun Batang', size: 18, weight: 700, color: '#8FB4D8', sleeve: '#1A1A2A', code: 'T-60', tab: 'WINTER' } },
  { id: 'S2', name: '벚꽃 길', kind: '계절', mode: 'timed', dur: 30, room: 'blossom', acts: ['walk', 'petal', 'flower'], sound: 'wind', coins: 10,
    desc: '꽃잎이 날리는 길을 함께 걸어요', place: '벚꽃길', reward: '꽃 머리핀', unlock: { t: 'season', key: 'spring' }, gift: 'flower',
    label: { cls: 'l-cream', font: 'Yeon Sung', size: 22, color: '#E88AA6', sleeve: '#F25AA3', code: 'T-60', tabs: ['#E88AA6', '#F3C9D4'] } },
  { id: 'S3', name: '여름 바다', kind: '계절', mode: 'timed', dur: 30, room: 'beach', acts: ['swim', 'walk', 'tea'], sound: 'wave', coins: 10,
    desc: '여름휴가! 모래사장에서 파도를 봐요', place: '바닷가', reward: '10코인', unlock: { t: 'season', key: 'summer' },
    label: { cls: 'l-white', font: 'Black Han Sans', size: 18, color: '#2F8AC8', sleeve: '#2E44A8', code: 'T-60', tab: 'SUMMER' } },
  { id: 'A1', name: '함께한 30일', kind: '기념', mode: 'timed', dur: 10, room: 'party', acts: ['party', 'cake', 'party'], sound: 'party', coins: 30,
    desc: '우리의 한 달을 축하해요', place: '파티룸', reward: '기념 액자', unlock: { t: 'days', days: 30 },
    label: { cls: 'l-grid', font: 'Do Hyeon', size: 20, color: '#E5531A', sleeve: '#1A1A2A', code: 'E-180', tab: '30D' } },
  { id: 'A2', name: '함께한 100일', kind: '기념', mode: 'timed', dur: 10, room: 'roof', acts: ['stars', 'party'], sound: 'party', coins: 50,
    desc: '100일 특별 방송. 옥상에서 불꽃놀이!', place: '옥상', reward: '트로피', unlock: { t: 'days', days: 100 },
    label: { cls: 'l-pattern', font: 'Dokdo', size: 24, color: '#2A2A2D', sleeve: '#3A3A4A', code: 'ACS-977', tab: '100D', pattern: true } },
  { id: 'A3', name: '우리의 일 년', kind: '기념', mode: 'timed', dur: 15, room: 'party', acts: ['party', 'cake', 'stars'], sound: 'party', coins: 100,
    desc: '1주년 기념 테이프. 일 년 동안의 추억을 돌아봐요', place: '파티룸', reward: '추억 모음', unlock: { t: 'days', days: 365 },
    label: { cls: 'l-cream', font: 'Gowun Batang', size: 18, weight: 700, color: '#A41C64', sleeve: '#F7EED6', code: '1YEAR' } },
  { id: 'X1', name: '한밤의 비밀', kind: '시크릿', mode: 'timed', dur: 20, room: 'roof', acts: ['stars', 'moon', 'stars'], sound: 'night', coins: 30, secret: true,
    desc: '모모가 혼자만 알던 옥상 별 보기 장소', place: '옥상', reward: '30코인', unlock: { t: 'secret' },
    label: { cls: 'l-black', font: 'DotGothic16', size: 14, color: '#2A2A2D', sleeve: '#1A1A2A', code: '-----' } }
];

PT.UNLOCK_HINT = function (t) {
  var u = t.unlock;
  switch (u.t) {
    case 'coin': return u.price + '코인으로 살 수 있어요';
    case 'intimacy': return '친밀도 Lv.' + u.lv + '이 되면 열려요';
    case 'act': return '모모가 ' + PT.ACTS[u.act].label + PT.josa(PT.ACTS[u.act].label, '을', '를') + ' ' + u.n + '번 하면 열려요' + (u.act === 'read' ? ' (TV → 더 보기 → 책 읽기)' : '');
    case 'done': return PT.tapeById(u.tape).name + ' 테이프를 ' + u.n + '번 끝내면 열려요';
    case 'season': return { winter: '겨울(12~2월)이나 눈 오는 날 받을 수 있어요', spring: '봄(3~4월)에만 받을 수 있어요', summer: '여름(7~8월)에만 받을 수 있어요' }[u.key];
    case 'days': return '함께한 지 ' + u.days + '일이 되면 열려요';
    case 'secret': return '어떤 조건일까요? 늦은 밤에 힌트가 있어요';
    default: return '';
  }
};

/* 성장 단계 */
PT.STAGES = [
  { d: 1, name: '처음 만난 사이', perk: '기본 행동 및 대사' },
  { d: 7, name: '조금 친해진 사이', perk: '애정 표현 및 새로운 대사' },
  { d: 30, name: '일상을 함께하는 사이', perk: '전용 행동 및 기념 테이프' },
  { d: 100, name: '소중한 친구', perk: '특별 이벤트 및 선물' },
  { d: 365, name: '우리의 일 년', perk: '1주년 기념 테이프 및 추억 모음' }
];
PT.STAGE_LINES = [
  ['반가워. 나는 모모이야.', '여기가 우리 집이구나.'],
  ['너 오면 기분이 좋아져.', '오늘은 뭐 하고 놀까?'],
  ['우리 이제 꽤 오래 같이 지냈다, 그치?', '너랑 보내는 하루가 좋아.'],
  ['넌 내 소중한 친구야.', '앞으로도 계속 같이 있자.'],
  ['일 년 동안 고마웠어. 내년에도 잘 부탁해!']
];
PT.INTIMACY = [0, 20, 60, 120, 200, 320, 480, 700, 1000];

/* 캐릭터 4종 (그림은 data/pockettv-sprites.json) */
PT.CHARACTERS = [
  { id: 'vidi', name: '비디', motif: '비디오테이프', desc: '테이프 속 장면을 전부 기억하는 친구' },
  { id: 'brown', name: '브라운', motif: '브라운관 TV', desc: '안테나로 날씨와 방송을 먼저 알아채는 친구' },
  { id: 'floppy', name: '플로피', motif: '플로피 디스크', desc: '1.44MB 안에 하루를 꼼꼼히 저장하는 친구' },
  { id: 'remo', name: '리모', motif: '리모컨', desc: '버튼 하나로 채널도 기분도 바꾸는 친구' }
];
PT.CHAR_STATES = ['idle', 'happy', 'eat', 'dirty', 'sleep', 'sick'];
PT.STATE_NAMES = { idle: '기본', happy: '행복', eat: '밥', dirty: '똥', sleep: '잠', sick: '아픔' };

/* 돌봄 밸런스: 간격·증감량은 전부 여기서 조정 */
PT.CARE_CFG = {
  bugEveryMin: 20,        // 노이즈 버그가 하나씩 생기는 간격(분)
  bugMax: 3,              // 바닥에 쌓이는 버그 최대 개수
  sickAfterMin: 60,       // 버그를 이만큼 방치하면 아픔(분, 가장 오래된 버그 기준)
  feedFull: 15,           // 먹이기: 배부름 +
  eatSec: 2,              // 먹는 모습(eat) 재생 시간(초)
  happySec: 2.5,          // 돌봄 직후 행복(happy) 표시 시간(초)
  cleanHappy: 8,          // 청소하기: 행복 +
  wakeHappyPenalty: 6,    // 자는 중 깨우면 행복 −
  repairHappy: 12,        // 수리하기: 행복 +
  sleepEnergyPerMin: 2,   // 자는 동안 에너지 회복(분당)
  fullDecayPerMin: 1 / 6, // 배부름 감소(분당)
  energyDecayPerMin: 1 / 8, // 깨어 있을 때 에너지 감소(분당)
  happyDecayPerMin: 1 / 10, // 행복 감소(분당)
  offlineFloor: { full: 35, happy: 40 } // 꺼져 있던 동안 이 아래로는 안 내려감
};

/* 상호작용 (TV 상단 버튼 줄, ▲로 페이지 전환). 1페이지는 핵심 돌봄 4개 + 녹화 */
PT.CARE_PAGES = [
  { name: '돌봄', keys: ['feed', 'clean', 'sleep', 'repair', 'rec'] },
  { name: '교감', keys: ['pet', 'hug', 'ball', 'talk', 'hide'] },
  { name: '생활', keys: ['snack', 'wash', 'dress', 'music', 'tea'] }
];
PT.CARE = {
  feed:  { label: '먹이기', icon: 'feed' }, clean: { label: '청소하기', icon: 'broom' },
  sleep: { label: '불 끄기', icon: 'moon' }, repair: { label: '수리하기', icon: 'wrench' }, rec: { label: '녹화', icon: 'rec' },
  pet: { label: '쓰다듬기', icon: 'heart' }, hug: { label: '안기', icon: 'hug' }, ball: { label: '공놀이', icon: 'ball' },
  talk: { label: '말걸기', icon: 'talk' }, hide: { label: '숨바꼭질', icon: 'eye' },
  snack: { label: '간식', icon: 'candy' }, wash: { label: '씻기', icon: 'drop' }, dress: { label: '옷', icon: 'shirt' },
  music: { label: '음악', icon: 'note' }, book: { label: '책 읽기', icon: 'book' }, decor: { label: '꾸미기', icon: 'star' }, tea: { label: '차', icon: 'cup' }, look: { label: '관찰', icon: 'look' }
};
PT.VHS_PAGES = [
  { name: 'VHS', keys: ['rew', 'play', 'pause', 'stop', 'eject'] },
  { name: 'VHS+', keys: ['ff', 'repeat', 'resume', 'shop', 'me'] }
];

/* 상점 */
PT.SHOP = {
  furniture: [
    { id: 'lamp', name: '스탠드', price: 60, desc: '집에 따뜻한 불빛. 모모가 아래서 쉬어요', act: 'lamp' },
    { id: 'radio', name: '라디오', price: 90, desc: '모모가 음악을 들어요', act: 'music' },
    { id: 'fishbowl', name: '어항', price: 110, desc: '모모가 물고기를 구경해요', act: 'fish' },
    { id: 'rug', name: '줄무늬 러그', price: 40, desc: '바닥이 포근해져요' },
    { id: 'poster', name: '별 포스터', price: 50, desc: '벽에 거는 별 포스터' },
    { id: 'clock', name: '뻐꾸기시계', price: 70, desc: '정각마다 모모가 시계를 봐요' }
  ],
  food: [
    { id: 'cookie', name: '쿠키', price: 10, desc: '행복 +8', fx: { happy: 8, full: 6 } },
    { id: 'strawberry', name: '딸기', price: 15, desc: '포만감 +10 · 행복 +6', fx: { happy: 6, full: 10 } },
    { id: 'pudding', name: '푸딩', price: 25, desc: '행복 +15', fx: { happy: 15, full: 8 } },
    { id: 'cocoa', name: '코코아', price: 20, desc: '에너지 +12', fx: { energy: 12, happy: 5 } }
  ],
  outfit: [
    { id: 'ribbon', name: '분홍 리본', price: 80, desc: '귀 옆에 리본' },
    { id: 'scarf', name: '빨간 목도리', price: 100, desc: '겨울엔 목도리' },
    { id: 'hat', name: '털모자', price: 120, desc: '파란 털모자' },
    { id: 'apron', name: '앞치마', price: 60, desc: '요리할 때 입어요' }
  ],
  toy: [
    { id: 'ballToy', name: '고무공', price: 30, desc: '선물하면 행복 +12', fx: { happy: 12 } },
    { id: 'blocks', name: '나무 블록', price: 45, desc: '선물하면 행복 +15', fx: { happy: 15, energy: -4 } },
    { id: 'plush', name: '곰 인형', price: 70, desc: '선물하면 행복 +20', fx: { happy: 20 } }
  ],
  frame: [
    { id: 'pink', name: '기본 남색 창', price: 0, colors: ['#0A246A', '#A6CAF0'] },
    { id: 'mint', name: '민트 창', price: 120, colors: ['#0A5A4A', '#7FD8C0'] },
    { id: 'sun', name: '선샤인 창', price: 120, colors: ['#8A4A0A', '#F5D38A'] },
    { id: 'grape', name: '포도 창', price: 150, colors: ['#4A1A8A', '#C8A6F0'] }
  ]
};
PT.SHOP_CATS = [['tape', '테이프'], ['furniture', '가구'], ['food', '음식'], ['outfit', '의상'], ['toy', '장난감'], ['frame', '창 색'], ['bag', '가방']];

PT.SOUNDS = { none: '없음', birds: '새소리', rain: '빗소리', keys: '키보드 소리', cafe: '카페', fire: '벽난로', wind: '바람 소리', wave: '파도', lullaby: '자장가', kitchen: '보글보글', party: '축하 노래', night: '풀벌레' };
PT.PLACES = { home: '우리 집', living: '거실', office: '사무실', study: '독서실', cafe: '카페', park: '공원', kitchen: '주방', rainy: '창가', night: '침실', beach: '바닷가' };
PT.CUSTOM_ACTS = ['read', 'knit', 'study', 'work', 'walk', 'tea', 'coffee', 'cook', 'eat', 'clean', 'music', 'nap', 'stretch', 'window'];

/* 기본 자동 재생 일정 (plan 3) */
PT.DEFAULT_SCHEDULE = [
  { time: '07:00', target: '01', days: [1, 2, 3, 4, 5], note: '기상 및 아침 식사' },
  { time: '09:00', target: '02', days: [1, 2, 3, 4, 5], note: '업무 시작 · 퇴근 카운트다운' },
  { time: '12:00', target: '10', days: [1, 2, 3, 4, 5], note: '점심 식사' },
  { time: '13:00', target: '02', days: [1, 2, 3, 4, 5], note: '오후 업무 시작' },
  { time: '18:00', target: '01', days: [1, 2, 3, 4, 5], note: '퇴근 및 자유시간' },
  { time: '20:00', target: '07', days: [1, 2, 3, 4, 5], note: '취미 생활' },
  { time: '23:00', target: '04', days: [0, 1, 2, 3, 4], note: '수면 및 하루 종료' },
  { time: '09:30', target: '01', days: [0, 6], note: '느긋한 주말 아침' },
  { time: '12:30', target: '10', days: [0, 6], note: '주말 브런치' },
  { time: '15:00', target: '12', days: [0, 6], note: '뒹굴뒹굴' },
  { time: '00:30', target: '04', days: [0, 6], note: '주말 취침' }
];

PT.RADIO_LINES = ['여기는 모모의 심야 라디오. 오늘 하루 어땠어?', '신청곡 받아요. 잔잔한 걸로!', '밤공기가 차가워. 이불 꼭 덮어.', '오늘 힘들었던 일은 여기 두고 가.', '라디오 끝나면 같이 자자.'];
PT.BROADCASTS = [
  { k: 'weather', title: '모모의 날씨 뉴스' },
  { k: 'cooking', title: '모모의 요리 교실' },
  { k: 'shopping', title: '모모 홈쇼핑' }
];
PT.RECIPES = [
  { id: 'pancake', name: '팬케이크', fx: { full: 15, happy: 10 } },
  { id: 'soup', name: '호박 수프', fx: { full: 18, energy: 6 } },
  { id: 'onigiri', name: '주먹밥', fx: { full: 20 } },
  { id: 'tart', name: '딸기 타르트', fx: { happy: 18, full: 8 } }
];

PT.tapeById = function (id) {
  for (var i = 0; i < PT.TAPES.length; i++) if (PT.TAPES[i].id === id) return PT.TAPES[i];
  var c = (PT.S && PT.S.custom) || [];
  for (var j = 0; j < c.length; j++) if (c[j].id === id) return c[j];
  return null;
};
