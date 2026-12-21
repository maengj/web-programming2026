const rows=[{"i": "1", "n": "강세윤", "u": "https://seyoom.github.io/final/"}, {"i": "2", "n": "권나은", "u": "https://aro0124.github.io/web_programming_naeun_2/"}, {"i": "3", "n": "김가영", "u": "https://buioed.github.io/Final_Projcet/"}, {"i": "4", "n": "김규린", "u": "https://gyurin79-blip.github.io/final-term_webprogramming/"}, {"i": "5", "n": "김민철", "u": "https://dasvie.github.io/WebDev_Final/"}, {"i": "6", "n": "김서은", "u": "https://seoeun10-pixel.github.io/runaria/"}, {"i": "7", "n": "김수빈", "u": "https://soobinsok-coder.github.io/final-task/"}, {"i": "8", "n": "김승언", "u": "https://seungeon-k.github.io/Web_Programming_Final/V2/"}, {"i": "9", "n": "김유나", "u": "https://dcdkyn.github.io/60252040_kyn_wpgimal/"}, {"i": "10", "n": "김자빈", "u": "https://gogonkong.github.io/webprogramming_final/"}, {"i": "11", "n": "김주현", "u": "https://onelenny1-debug.github.io/Finalterm-Poster/"}, {"i": "12", "n": "김채현", "u": "https://lunakim0819.github.io/webprogramming-final/"}, {"i": "13", "n": "문소희", "u": "https://msh061130-create.github.io/webprogramming_final/"}, {"i": "14", "n": "문주경", "u": "https://mtanbi.github.io/web-programing_2026-2/"}, {"i": "15", "n": "박정현", "u": "https://junghvnn.github.io/final_web_programming/"}, {"i": "16", "n": "박진영", "u": "https://chuchandesu.github.io/final_webp/"}, {"i": "17", "n": "왕성윤", "u": "https://lanaba13.github.io/60231148_webprograming_final/"}, {"i": "18", "n": "유민주", "u": "https://cominginpurple-art.github.io/new_repository_yoominju/index.html"}, {"i": "19", "n": "이강", "u": "https://erivver.github.io/kanglee60231149/free-time/"}, {"i": "20", "n": "이다빈", "u": "https://github.com/leedabin6597/webp_final"}, {"i": "21", "n": "이세림", "u": "https://serimlee-mju.github.io/repository-2026-2/"}, {"i": "22", "n": "이아린", "u": "https://rin060222.github.io/60251127_leearin_/"}, {"i": "23", "n": "이연재", "u": "https://yeonjae1207.github.io/ES-DEVLIN-_-FINAL/"}, {"i": "24", "n": "이유빈", "u": "https://yubinlee7.github.io/final/"}, {"i": "25", "n": "이은교", "u": "https://eungyo26.github.io/Web-programming-Final/"}, {"i": "26", "n": "이채서", "u": "https://lchaeseo.github.io/final_web_programming/"}, {"i": "27", "n": "이혜니", "u": "https://leehyeni.github.io/final-project/"}, {"i": "28", "n": "장준혁", "u": "https://peesechizza139.github.io/webprogramming3/"}, {"i": "29", "n": "정예빈", "u": "https://yebin0190.github.io/new_repository/"}, {"i": "30", "n": "제가휘", "u": "https://mygahwi-dotcom.github.io/friction-index/"}, {"i": "31", "n": "조우성", "u": "https://cws7833.github.io/26-2WebPG_cws3/"}, {"i": "32", "n": "천정훈", "u": "https://shupree.github.io/WebProgramming_Final/"}, {"i": "33", "n": "한성빈", "u": "https://hanseongbeen.github.io/moving_web_poster/"}, {"i": "34", "n": "한준희", "u": "https://jhgit012.github.io/Final_Exam/"}, {"i": "35", "n": "홍라희", "u": "https://kimmarduckyee.github.io/SeoulArtistFair_webpgfinal/"}]
const titles='RE:BUILD|가리사니 흥신소|HIDE & PEEK|Alice in Wonderland|Daslb3n Listening Party|LUNARIA|이륙 포트폴리오|간조 LOW TIDE|Sugar Snow Class|웹 포스터|SGC 2027|見ないで、こっち見て。|가을의 단비|KDA Firestarter|소문의 낙원|자유롭게 소리를 지르는 방법|The Seoul Spirits & Wine Fair|HAPA KRISTIN|Free Time|Year-End Jazz Concert|색각이상자를 배려하는 트리 꾸미기|Pick Your Heart|Es Devlin, Come Home Again|웹 포스터|A Drop of Time|The Lost Thought Fair|Hallucination!|Ultramarines Call|Van Gogh The immersive|Friction Index|태양계 순환선|Museum of Trick|명지대학교 인문캠퍼스 불꽃축제|RE:VOLUTION 학생의 희망!|Seoul Artist Fair'.split('|')
let order=rows.slice()
const find=s=>document.querySelector(s)
function show(){
const grid=find('#grid')
grid.replaceChildren()
for(const {i,n,u} of order){
const t=titles[i-1]
if(!(n+t).toLowerCase().includes(find('#q').value.trim().toLowerCase()))continue
const li=document.createElement('li')
li.innerHTML='<a target="_blank" rel="noopener noreferrer"><div class="thumb"></div><div class="title"></div><div class="student"></div></a>'
li.firstChild.href=u
li.querySelector('.title').textContent=t
li.querySelector('.student').textContent=n
li.querySelector('.student').dataset.no=String(i).padStart(2,'0')
const box=li.querySelector('.thumb')
if(i==20)box.dataset.label='GitHub 저장소 ↗'
{const img=new Image();img.alt=n+' 작품 미리보기';img.src='thumb/'+i+'.webp';box.append(img)}
grid.append(li)
}
find('#count').textContent=grid.children.length
find('#empty').hidden=!!grid.children.length
}
find('#q').oninput=show
function sortWorks(mode){
 const query=find('#q').value.trim().toLowerCase()
 const visible=items=>items.filter(({i,n})=>(n+titles[i-1]).toLowerCase().includes(query))
 const before=visible(order)
 order=rows.slice()
 if(mode==='random'){
   for(let i=order.length-1;i>0;i--){
     const j=Math.floor(Math.random()*(i+1))
     ;[order[i],order[j]]=[order[j],order[i]]
   }
   const after=visible(order)
   if(after.length>1 && after[0]===before[0]){
     const a=order.indexOf(after[0]), b=order.indexOf(after[1+Math.floor(Math.random()*(after.length-1))])
     ;[order[a],order[b]]=[order[b],order[a]]
   }
 }else order.sort((a,b)=>a.n.localeCompare(b.n,'ko'))
 document.querySelectorAll('[data-sort]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.sort===mode))
 show()
}
document.querySelectorAll('[data-sort]').forEach(b=>b.onclick=()=>sortWorks(b.dataset.sort))
order=[]
sortWorks('random')
