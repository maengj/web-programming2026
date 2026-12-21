const works = [
  {"i": "1", "n": "강세윤", "u": "https://seyoom.github.io/final/", "title": "RE:BUILD"},
  {"i": "2", "n": "권나은", "u": "https://aro0124.github.io/web_programming_naeun_2/", "title": "가리사니 흥신소"},
  {"i": "3", "n": "김가영", "u": "https://buioed.github.io/Final_Projcet/", "title": "HIDE & PEEK"},
  {"i": "4", "n": "김규린", "u": "https://gyurin79-blip.github.io/final-term_webprogramming/", "title": "Alice in Wonderland"},
  {"i": "5", "n": "김민철", "u": "https://dasvie.github.io/WebDev_Final/", "title": "Daslb3n Listening Party"},
  {"i": "6", "n": "김서은", "u": "https://seoeun10-pixel.github.io/runaria/", "title": "LUNARIA"},
  {"i": "7", "n": "김수빈", "u": "https://soobinsok-coder.github.io/final-task/", "title": "이륙 포트폴리오"},
  {"i": "8", "n": "김승언", "u": "https://seungeon-k.github.io/Web_Programming_Final/V2/", "title": "간조 LOW TIDE"},
  {"i": "9", "n": "김유나", "u": "https://dcdkyn.github.io/60252040_kyn_wpgimal/", "title": "Sugar Snow Class"},
  {"i": "10", "n": "김자빈", "u": "https://gogonkong.github.io/webprogramming_final/", "title": "웹 포스터"},
  {"i": "11", "n": "김주현", "u": "https://onelenny1-debug.github.io/Finalterm-Poster/", "title": "SGC 2027"},
  {"i": "12", "n": "김채현", "u": "https://lunakim0819.github.io/webprogramming-final/", "title": "見ないで、こっち見て。"},
  {"i": "13", "n": "문소희", "u": "https://msh061130-create.github.io/webprogramming_final/", "title": "가을의 단비"},
  {"i": "14", "n": "문주경", "u": "https://mtanbi.github.io/web-programing_2026-2/", "title": "KDA Firestarter"},
  {"i": "15", "n": "박정현", "u": "https://junghvnn.github.io/final_web_programming/", "title": "소문의 낙원"},
  {"i": "16", "n": "박진영", "u": "https://chuchandesu.github.io/final_webp/", "title": "자유롭게 소리를 지르는 방법"},
  {"i": "17", "n": "왕성윤", "u": "https://lanaba13.github.io/60231148_webprograming_final/", "title": "The Seoul Spirits & Wine Fair"},
  {"i": "18", "n": "유민주", "u": "https://cominginpurple-art.github.io/new_repository_yoominju/index.html", "title": "HAPA KRISTIN"},
  {"i": "19", "n": "이강", "u": "https://erivver.github.io/kanglee60231149/free-time/", "title": "Free Time"},
  {"i": "20", "n": "이다빈", "u": "https://leedabin6597.github.io/webp_final/", "title": "Year-End Jazz Concert"},
  {"i": "21", "n": "이세림", "u": "https://serimlee-mju.github.io/repository-2026-2/", "title": "색각이상자를 배려하는 트리 꾸미기"},
  {"i": "22", "n": "이아린", "u": "https://rin060222.github.io/60251127_leearin_/", "title": "Pick Your Heart"},
  {"i": "23", "n": "이연재", "u": "https://yeonjae1207.github.io/ES-DEVLIN-_-FINAL/", "title": "Es Devlin, Come Home Again"},
  {"i": "24", "n": "이유빈", "u": "https://yubinlee7.github.io/final/", "title": "웹 포스터"},
  {"i": "25", "n": "이은교", "u": "https://eungyo26.github.io/Web-programming-Final/", "title": "A Drop of Time"},
  {"i": "26", "n": "이채서", "u": "https://lchaeseo.github.io/final_web_programming/", "title": "The Lost Thought Fair"},
  {"i": "27", "n": "이혜니", "u": "https://leehyeni.github.io/final-project/", "title": "Hallucination!"},
  {"i": "28", "n": "장준혁", "u": "https://peesechizza139.github.io/webprogramming3/", "title": "Ultramarines Call"},
  {"i": "29", "n": "정예빈", "u": "https://yebin0190.github.io/new_repository/", "title": "Van Gogh The immersive"},
  {"i": "30", "n": "제가휘", "u": "https://mygahwi-dotcom.github.io/friction-index/", "title": "Friction Index"},
  {"i": "31", "n": "조우성", "u": "https://cws7833.github.io/26-2WebPG_cws3/", "title": "태양계 순환선"},
  {"i": "32", "n": "천정훈", "u": "https://shupree.github.io/WebProgramming_Final/", "title": "Museum of Trick"},
  {"i": "33", "n": "한성빈", "u": "https://hanseongbeen.github.io/moving_web_poster/", "title": "명지대학교 인문캠퍼스 불꽃축제"},
  {"i": "34", "n": "한준희", "u": "https://jhgit012.github.io/Final_Exam/", "title": "RE:VOLUTION 학생의 희망!"},
  {"i": "35", "n": "홍라희", "u": "https://kimmarduckyee.github.io/SeoulArtistFair_webpgfinal/", "title": "Seoul Artist Fair"}
]
const grid = document.querySelector('#grid')
const query = document.querySelector('#q')
const controls = document.querySelectorAll('[data-sort]')
const cards = works.map(({i, n, u, title}) => {
  const card = document.createElement('li')
  card.innerHTML = '<a target="_blank" rel="noopener noreferrer"><div class="thumb"><img alt=""></div><div class="title"></div><div class="student"></div></a>'
  card.firstElementChild.href = u
  card.querySelector('img').src = 'thumb/' + i + '.webp'
  card.querySelector('.title').textContent = title
  card.querySelector('.student').textContent = n
  return {card, name:n, keywords:(n + ' ' + title).toLowerCase()}
})

function filterWorks() {
  const term = query.value.trim().toLowerCase()
  let count = 0
  for (const {card, keywords} of cards) {
    card.hidden = !keywords.includes(term)
    if (!card.hidden) count++
  }
  document.querySelector('#count').textContent = count
  document.querySelector('#empty').hidden = count > 0
}

function sortWorks(mode) {
  if (mode === 'random') {
    const first = cards.find(item => !item.card.hidden)
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[cards[i], cards[j]] = [cards[j], cards[i]]
    }
    const visible = cards.filter(item => !item.card.hidden)
    if (visible.length > 1 && visible[0] === first && grid.children.length) {
      const a = cards.indexOf(first)
      const b = cards.indexOf(visible[1])
      ;[cards[a], cards[b]] = [cards[b], cards[a]]
    }
  } else {
    cards.sort((a,b) => a.name.localeCompare(b.name, 'ko'))
  }
  grid.replaceChildren(...cards.map(item => item.card))
  controls.forEach(button => button.setAttribute('aria-pressed', button.dataset.sort === mode))
}

query.addEventListener('input', filterWorks)
controls.forEach(button => button.addEventListener('click', () => sortWorks(button.dataset.sort)))
filterWorks()
sortWorks('random')
