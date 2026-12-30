'use strict'
const $ = s=>document.querySelector(s)
const map=$('#map'), room=$('#room'), sheet=$('#sheet')
const me = 'User', companion = 'Char'
const paths={
 home:'M3 11 12 3l9 8M5 10v11h5v-6h4v6h5V10',
 chat:'M4 4h16q2 0 2 2v10q0 2-2 2H9l-6 4V6q0-2 1-2ZM7 9h10M7 13h7',
 moon:'M20.8 14A9 9 0 0 1 10 3a9 9 0 1 0 10.8 11Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 leaf:'M20 3C20 15 17 21 6 18 1 8 10 5 20 3ZM3 22l11-12',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 seed:'M12 21V10Q12 2 22 3q0 9-10 9M12 17Q3 18 2 9q8 0 10 8M7 22h10',
 pen:'M4 21 6 15 18 3q2-2 4 2L10 18ZM15 6l4 4M3 22h17',
 gear:'M3 6h7m5 0h6M3 12h12m5 0h1M3 18h3m5 0h10M14 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0M19 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0M10 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
 back:'M15 5l-7 7 7 7', next:'M9 5l7 7-7 7', close:'M6 6l12 12M18 6 6 18',
 send:'M12 20V4M5 11l7-7 7 7', reset:'M4 10a8 8 0 1 1 2 8M4 4v6h6',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5m0-9v.4',
 full:'M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5'
}
const ico=k=>`<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`
const btn=(action,body,css='',attrs='')=>`<button type="button" class="${css}" data-act="${action}" ${attrs}>${body}</button>`
const glyph=(a,icon,alt,css='round')=>btn(a,ico(icon),css,`aria-label="${alt}" title="${alt}"`)
const go=(id,label,css='')=>btn('go:'+id,label,css)
const action=(id,label)=>btn(id,label,'primary')
const escapeText=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
const init=()=>({mood:'想放空',mode:'pending',read:true,version:0,night:false,turns:[],film:0,diary:2,paused:true,seconds:60,focus:.405,pet:0,muted:false})
let s=init(), screen='library',toastId,tick,press,openedBy
const isSmall=()=>matchMedia('(max-width: 789px)').matches
const day=()=>s.mode==='pending'?'13':'14'
function toast(t) {
  const el=$('#toast');el.textContent=t;el.classList.add('on')
  clearTimeout(toastId);toastId=setTimeout(()=>el.classList.remove('on'),2800)
}
function header(title,eng,extra=''){
  return `<header>${glyph('home','home','回到树屋')}<div class="heading"><h2>${title}</h2><em>${eng}</em></div>${extra||glyph('help','info','体验说明')}</header>`
}
function drawMap(){
 map.innerHTML=`<div class="canopy">
  <div class="sign">Treehouse</div>
  ${btn('mood','04 / '+day()+' · 晴','weather','aria-label="打开今日心情"')}
  ${glyph('settings','gear','演示设置')}
 </div>
 <img class="welcome" alt="Welcome home, darling" src="art/welcome.webp">
 <div class="couple">
   ${btn('char','<span>🐿️</span><b>Char<small>晒太阳</small></b>','who')}
   ${btn('mood',`<b>User<small>${s.mood}</small></b><span>🐇</span>`,'who you')}
 </div>
 <div class="mapbox">
   <div class="tree"><img src="art/tree.webp" alt="长着六个房间的树屋">
   ${story.rooms.map(([id,cn,en,n])=>btn('go:'+id,`<strong>${cn}</strong><i>${en}</i>`,'tag '+id,
   `style="background-image:url(art/room-${n}.webp)" aria-label="${cn} · ${en}" aria-current="${screen===id?'page':'false'}"`)).join('')}</div>
 </div>
 ${btn('help',ico('info')+' 交互导览　·　虚构对话演示','info')}`
}
function library(){
 const objects=[['archive','档案柜','Archives',12,36],['diary','书架','Bookshelf',34,28],['lane','回忆长廊','Memory Lane',61,26],['desk','书桌','Writing Desk',87,41]]
 room.innerHTML=`<section class="library ${s.night?'night':''}">
  <div class="land">
   <div class="pan" tabindex="0" aria-label="横向拖动探索图书馆">
    <div class="paint">
      <img draggable="false" class="light" src="art/day.webp" alt="窗边的图书馆，书架下睡着一只橘猫">
      <img draggable="false" class="light dark" src="art/night.webp" alt="">
      ${objects.map(([id,name,en,x,y])=>btn(id,`<strong>${name}</strong><i>${en}</i>`,'object',`style="left:${x}%;top:${y}%"`)).join('')}
      ${btn('light','','lamp','aria-label="开关桌灯"')}
      ${btn('pet','z <sup>z</sup> ᴢ','cat','aria-label="摸摸布丁，长按抱抱"')}
    </div>
   </div>
   <div class="tools">${glyph('home','home','回到树屋')}${glyph('go:chat','chat','日常聊天')}<div class="heading"><h2>图书馆</h2><em>Library</em></div>${glyph('expand','full','切换沉浸模式')}${glyph('light',s.night?'sun':'moon','切换昼夜')}</div>
   ${glyph('left','back','向左看','round left')}${glyph('right','next','向右看','round right')}
   <div class="dots">${objects.map(([id,label,en,x])=>btn('pan:'+x,'','dot',`aria-label="移到${label}"`)).join('')}</div>
  </div>
  <nav class="dock" aria-label="常用入口">${[['diary','book','日记本','Diary'],['seeds','seed','小苗苗','Little Seeds'],['desk','pen','整理','Dreaming']].map(([a,k,c,e])=>btn(a,ico(k)+`<span>${c}<i>${e}</i></span>`)).join('')}</nav>
  ${go('chat',ico('chat')+`<span>${s.mode==='pending'?'布丁，今天还要叫我起床吗？':'试试下一次午睡，听听 Char 怎么说'}</span>`+ico('next'),'teaser')}
 </section>`
 const pan=$('.pan'),paint=$('.paint'),cat=$('.cat')
 let gesture,held=false,blocked=false
 function sync(){
  const max=pan.scrollWidth-pan.clientWidth
  $('.left').hidden=pan.scrollLeft<2;$('.right').hidden=pan.scrollLeft>=max-2
  $('.dots').hidden=max<5
  if(max>4)s.focus=(pan.scrollLeft+pan.clientWidth/2)/paint.clientWidth
  let closest=objects.reduce((a,b)=>Math.abs(a[3]/100-s.focus)<Math.abs(b[3]/100-s.focus)?a:b)
  document.querySelectorAll('.dot').forEach((el,i)=>el.classList.toggle('active',objects[i]===closest))
 }
 function position(){pan.scrollLeft=s.focus*paint.clientWidth-pan.clientWidth/2;sync()}
 pan.onscroll=sync
 observer?.disconnect();observer=new ResizeObserver(position);observer.observe(pan)
 pan.onpointerdown=e=>{
  if(e.button!==0)return
  gesture={x:e.clientX,y:e.clientY,start:pan.scrollLeft};blocked=held=false
  if(cat.contains(e.target))press=setTimeout(()=>{held=true;toast('布丁往你怀里一滚，把下巴搁在了你手心。')},550)
 }
 pan.onpointermove=e=>{
  if(!gesture)return
  if(Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)>7){blocked=true;clearTimeout(press)}
  if(blocked&&e.pointerType==='mouse'){pan.setPointerCapture(e.pointerId);pan.scrollLeft=gesture.start+gesture.x-e.clientX}
 }
 pan.onpointerup=pan.onpointercancel=pan.onlostpointercapture=()=>{gesture=null;clearTimeout(press)}
 pan.addEventListener('click',e=>{if((held||blocked)&&e.detail){e.stopPropagation();e.preventDefault()}},true)
 cat.oncontextmenu=e=>e.preventDefault()
 position()
}
let observer
function row(text,user=false,extra=''){
 return `<div class="row ${user?'user':''}"><div class="avatar">${user?'🐇':'🐿️'}</div><div><small>${user?me:companion}</small><div class="bubble">${escapeText(text)}</div>${extra}</div></div>`
}
const versions=()=>`<div class="version">${glyph('switch','back','上一版','mini')} ${s.version+1} / 2 ${glyph('switch','next','下一版','mini')} ${go('yarn','查看分支','link')}</div>`
function chat(){
 const refs=sources(s.mode,s.read)
 const cited=refs.length?btn('proof',ico('leaf')+' 本轮翻阅 · '+refs.length,'leaf'):'<small class="no-ref">本轮未引用历史</small>'
 let branch=s.turns.filter(t=>t.branch===s.version&&t.mode===s.mode)
 room.innerHTML=`<section class="chatroom">
 ${header('日常聊天','Daily Time',glyph('settings','gear','聊天设置'))}
 <div id="conversation" aria-live="polite">
 <div class="dateline">4 月 ${day()} 日　·　下午 2:10　 / 　演示对话</div>
 ${row('我想在店里睡个午觉。布丁今天有什么任务呀？',true)}
 ${row(response(s.mode,s.version,s.read),false,'<div class="line">'+cited+versions()+'</div>')}
 ${branch.map(t=>row(t.ask,true)+row(t.say,false,t.ref?btn('record:'+t.ref,ico('leaf')+' 当时的原话','leaf'):'')).join('')}
 </div>
 <footer class="composer">
 <div class="choices">${btn('correct',s.mode==='pending'?'我改主意了，不用叫我':'调整午睡偏好','choice')}${btn('hug','抱抱布丁','choice')}${btn('seeds',ico('seed')+'小苗苗','choice')}</div>
 <form id="send"><input id="words" aria-label="发送演示消息" maxlength="160" placeholder="说点什么…  预设回复演示" autocomplete="off">${glyph('submit','send','发送','round submit')}</form>
 </footer></section>`
 $('#send').onsubmit=e=>{e.preventDefault();send()}
 const c=$('#conversation');c.scrollTop=c.scrollHeight
}
function add(ask,say,ref=''){
 s.turns.push({mode:s.mode,branch:s.version,ask,say,ref})
 if(screen!=='chat'){navigate('chat');return}
 chat()
}
function send(){
 const v=$('#words').value.trim();if(!v){$('#words').focus();return}
 if(/不.*叫|别.*叫|改主意|陪睡/.test(v)){correct(v);return}
 if(/午睡|叫醒|闹钟/.test(v)){add(v,response(s.mode,s.version,s.read));return}
 if(/累|抱|不开心|难过/.test(v)){add(v,'把手伸过来一点。嗯，一边是我的手，另一边是布丁的爪子。');return}
 if(/猫|布丁|店长/.test(v)){if(!s.read)add(v,'它在窗边打盹呢，过去看看？');else add(v,'还在认真当店长呢。你雇它的时候，第一件差事就是把窗台坐热。','first');return}
 add(v,'我把椅子往你这边挪了一点。想继续说，还是跟我去窗边一起坐坐？')
}
function correct(ask){
 if(s.mode==='pending'&&!s.turns.some(t=>t.branch===s.version&&t.mode===s.mode&&t.ref==='change')){
   add(ask||story.pages[2][2],story.pages[2][3],'change')
 }
 show('seeds')
}
function card(i) {
 const [date,title,ask,say]=story.pages[i]
 return `<article><small>${date}　·　${title}</small><p><b>User</b>　${ask}</p><p><b>Char</b>　${say}</p></article>`
}
function panel(label,body){
 if(!sheet.open)openedBy=document.activeElement
 sheet.innerHTML=`<div class="lid"><h2 id="title">${label}</h2>${glyph('close','close','关闭')}</div><div class="inside">${body}</div>`
 if(!sheet.open)sheet.showModal()
 $('.inside').scrollTop=0;sheet.querySelector('button').focus({preventScroll:true})
}
function dismiss(){
 if(sheet.open)sheet.close()
 if(openedBy?.isConnected)openedBy.focus({preventScroll:true})
}
function show(a){
 const [label,note]=story.modes[s.mode]
 switch(a){
 case 'help':
  panel('今天，去树屋坐坐',`<p>你和 Char 经营着一家面包店。店里有只爱睡觉的橘猫，名叫布丁。</p>
  <article><b>01　看看它记住了什么</b><p>进入日常聊天，点回复下的「本轮翻阅」，找出闹钟的来历。</p>
  <b>02　改一次主意</b><p>点「我改主意了」，在小苗苗里选择长期保留，或只让它这次陪睡。</p>
  <b>03　再睡一次午觉</b><p>比较第二天的答复。用箭头切换版本，沿不同的分支聊下去。</p></article>
  <p>虚构场景，采用本地预设回复。刷新会清空本次操作。无需登录，没有真实提醒。</p>${action('go:chat','走进面包店')}`);break
 case 'settings':
  panel('树屋设置',`<p>对话、心情和选择仅在这个页面内生效。</p>${btn('reading','允许翻阅过往对话　'+(s.read?'已开启':'已关闭'),'tile','role="switch" aria-checked="'+s.read+'"')}
  <p>开关会重放当前午睡示例。关闭后，示例回复不使用历史记录。已发送的消息仍留在各自分支。</p>
  <div class="actions">${btn('help','交互导览')}${btn('reset','重置演示')}</div>`);break
 case 'reset':
  panel('重新开始这段故事？','<p>清空当前演示中的聊天、偏好与心情，恢复最初的午睡故事。</p>'+btn('close','取消')+' '+action('clear','确定重置'));break
 case 'mood':
  panel('今天过得怎么样？',`<p>选一个心情，放在树屋门口。之后也可以随时换。</p><div class="actions">${story.moods.map(m=>btn('moodSet:'+m,m,s.mood===m?'primary':'')).join('')}</div>`);break
 case 'char':
  panel('Char 的便签',`<p>今天的心情是「晒太阳」。布丁给你留了一半窗台，我就坐在另一半。</p>${action('go:window','一起坐一会儿')}`);break
 case 'proof':
  panel('本轮翻阅',`<p>这版回答翻过下面的对话。每一页都保留了两个人的原话。</p>
    ${sources(s.mode,s.read).map(card).join('')}
    ${s.mode==='pending'?'<p>还有一条更新的消息没被这版回答用到。</p>'+action('change','看 4 月 13 日的更正'):`<p>你确认的规则：${note}</p>${btn('seeds','调整偏好')}`}`);break
 case 'first':panel('当时的原话',card(0)+btn('lane','回忆长廊'));break
 case 'change':panel('后来的变化',card(2)+action('seeds','去小苗苗确认'));break
 case 'lane':
  panel('回忆长廊',`<p>从面包店的第一天，读到一次小小的改口。</p>${[0,1,2].map(card).join('')}${action('seeds','查看当前偏好')}`);break
 case 'archive':
  panel('档案柜',`<small>面包店 · 3 段往事</small><p>${label}　${note}</p>
  ${btn('seeds','管理午睡偏好','tile')}${btn('lane','查看全部对话原文','tile')}${btn('settings','翻阅权限 · '+(s.read?'已开启':'已关闭'),'tile')}`);break
 case 'desk':
  panel('书桌 · 整理',`<p>4 月 13 日　合上店门以后</p>
   <article><b>日记本</b><p>记下铃铛收回柜子时，布丁正在做的事。</p>${btn('diary','读日记')}</article>
   <article><b>小苗苗 · ${label}</b><p>${note}</p>${btn('seeds','打开小苗苗')}</article>
   <article><b>下次见面</b><p>${!s.read?'翻阅已关闭。只从当下的消息开始。':s.mode==='quiet'?'把窗帘拉好，让它安静陪睡。':s.mode==='wake'?'请布丁到点来叫醒你。':'先问今天想怎么睡。'}</p>${go('chat','听听 Char 会怎么说')}</article>`);break
 case 'diary':{
   const [date,name,,,words]=story.pages[s.diary]
   panel('日记本',`<article class="diary"><small>April ${date.slice(3)}　 / 　Char's diary</small><h3>${name}</h3><p>${words}</p><i>— Char</i></article>
   <div class="actions">${glyph('diaryPrev','back','前一页')}<span>${s.diary+1} / 3</span>${glyph('diaryNext','next','后一页')}${btn('excerpt','对照原话')}</div>`);break}
 case 'excerpt':panel('日记的来处',card(s.diary)+btn('diary','返回日记'));break
 case 'seeds':
  panel('小苗苗 · 午睡偏好',`<small>${label}</small><p>${note}</p>${card(2)}
  <p>选择后直接体验下一次午睡。这里的“以后”只在本次演示中生效。</p>
  ${[['quiet','以后让布丁安静陪睡'],['skip','仅这一次，下次再问'],['wake','改成以后到点叫醒我']].map(([key,x])=>btn('keep:'+key,x+(key===s.mode?' ✓':''),key==='quiet'?'primary tile':'tile')).join('')}
  ${s.mode!=='pending'?btn('keep:pending','撤回选择，恢复原样','link'):''}
  ${s.read?'':'<p>翻阅已关闭，打开后才能在新回复中使用偏好。</p>'+btn('settings','查看设置')}`);break
 case 'news':
  panel('在这页陪我',`<p>Char 只看这张虚构小报。选一句带回聊天。</p>${btn('report','布丁也有工作证了？','tile')}${btn('reportOld','最早是谁雇了布丁？','tile')}`);break
 }
}
function other(){
 if(screen==='yarn'){
  room.innerHTML=`<section class="extra">${header('毛线篮','Yarn Basket')}<div class="scroll">
  <h3>同一个午后，两条故事线</h3><p>从一条回复继续聊，另一条会留在原处。</p>
  ${[0,1].map(v=>`<article class="branch"><small>${v===s.version?'正在这里　·　':''}分支 0${v+1}　 / 　续聊 ${s.turns.filter(t=>t.branch===v&&t.mode===s.mode).length} 轮</small>
  <p>${response(s.mode,v,s.read)}</p>${btn('branch:'+v,'沿这条线聊下去',v===s.version?'primary':'')}</article>`).join('')}</div></section>`
 } else if(screen==='window'){
  room.innerHTML=`<section class="extra">${header('窗边','Window Seat')}<div class="view ${s.night?'evening':''}">
   <div class="quiet"><span>和 Char 一起，安静一分钟</span><strong id="timer"></strong><p>${s.seconds?'不用说话。听，布丁在打呼噜。':'一分钟到了。想再坐一会儿吗？'}</p>
   ${btn('clock',s.paused?(s.seconds===60?'坐一会儿':s.seconds?'继续':'再来一分钟'):'暂停','primary')} ${btn('light','换个时分')}</div></div></section>`
  const print=()=>$('#timer').textContent=s.seconds===60?'01:00':'00:'+String(s.seconds).padStart(2,'0')
  print()
  if(!s.paused)tick=setInterval(()=>{s.seconds--;print();if(!s.seconds){s.paused=true;draw()}},1000)
 } else if(screen==='film'){
  const [date,title,,,words]=story.pages[s.film]
  room.innerHTML=`<section class="extra">${header('放映室','Movie Room')}<div class="scroll cinema">
  <div class="still" style="background-image:url(art/${s.film===2?'night':'day'}.webp);background-position:${[67,34,95][s.film]}% 78%"><em>April ${date.slice(3)}</em></div>
  <h3>${title}</h3><p>${words}</p><div class="actions">${glyph('filmPrev','back','上一幕')} ${s.film+1} / 3 ${glyph('filmNext','next','下一幕')} ${btn('filmPage','看这天的日记')}</div></div></section>`
 } else {
  room.innerHTML=`<section class="extra">${header('陪逛','Outside')}<div class="scroll"><article class="news"><small>THE MOON GAZETTE　　 APR 13</small><h3>月亮街小报</h3>
  <div class="photo"></div><h4>店长有了新工牌，背面却写着「请勿打扰」</h4>
  <p>今天下午，本报记者在面包店采访了橘猫布丁。关于午休期间是否继续提供叫醒服务，布丁拒绝回答，并换了个姿势继续睡觉。</p>
  ${btn('news',ico('chat')+' 在这页陪我','primary')}</article></div></section>`
 }
}
function draw(){
 clearInterval(tick);observer?.disconnect();clearTimeout(press)
 document.body.dataset.room=screen;drawMap()
 if(screen==='chat')chat()
 else if(screen==='library'||screen==='home')library()
 else other()
}
function navigate(id){
 dismiss();s.paused=true;clearInterval(tick)
 document.body.classList.remove('expanded')
 screen=id;draw();if(!isSmall()||id!=='home')room.focus({preventScroll:true})
}
function apply(a){
 const [key,v]=a.split(':')
 switch(key){
 case 'go':navigate(v);break
 case 'home':navigate(isSmall()?'home':'library');if(!isSmall())map.querySelector('.tag.chat').focus();break
 case 'close':dismiss();break
 case 'expand':document.body.classList.toggle('expanded');break
 case 'light':s.night=!s.night;if($('.land')){$('.land').parentElement.classList.toggle('night',s.night);$('.tools [data-act=light]').innerHTML=ico(s.night?'sun':'moon')}else draw();break
 case 'left':case 'right':case 'pan':{
   const p=$('.pan'),x=key==='pan'?$('.paint').clientWidth*Number(v)/100-p.clientWidth/2:p.scrollLeft+(key==='left'?-1:1)*p.clientWidth*.7
   p.scrollTo({left:x,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});break}
 case 'pet':toast(story.cat[s.pet++%story.cat.length]);break
 case 'moodSet':s.mood=v;dismiss();drawMap();toast('今天的心情留在了树屋门口。');break
 case 'clear':s=init();navigate(isSmall()?'home':'library');toast('树屋已恢复初始状态。');break
 case 'keep':s.mode=v;s.version=0;navigate('chat');toast(v==='pending'?'已撤回 · 回到昨天':s.read?'下一次午睡 · '+story.modes[v][0]:'翻阅已关闭 · 本轮未引用历史');break
 case 'reading':s.read=!s.read;draw();show('settings');break
 case 'switch':s.version=1-s.version;chat();break
 case 'branch':s.version=Number(v);navigate('chat');break
 case 'record':show(v);break
 case 'correct':correct();break
 case 'hug':add('让我也抱抱布丁。','接好这块热乎乎的面包。小心，它刚才偷吃了半勺奶油。');break
 case 'submit':send();break
 case 'diaryNext':case 'diaryPrev':s.diary=(s.diary+(key==='diaryNext'?1:2))%3;show('diary');break
 case 'filmNext':case 'filmPrev':s.film=(s.film+(key==='filmNext'?1:2))%3;draw();break
 case 'filmPage':s.diary=s.film;show('diary');break
 case 'clock':if(!s.seconds)s.seconds=60;s.paused=!s.paused;draw();break
 case 'report':dismiss();add('《月亮街小报》里说，布丁也有工作证了？','看背面那行「请勿打扰」。它把午休制度直接挂脖子上了。');break
 case 'reportOld':dismiss();add('读到《月亮街小报》突然想问，最早是谁雇了布丁？',s.read?'是你先提的。我负责写聘书，你负责按爪印。':'这张报纸上没写是谁。你愿意的话，可以在设置里允许我翻一翻以前的对话。',s.read?'first':'');break
 default:show(key)
 }
}
document.addEventListener('click',e=>{
 const key=e.target.closest('button[data-act]')?.dataset.act
 if(key)apply(key)
 if(e.target===sheet){
   const b=sheet.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dismiss()
 }
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!sheet.open){if(document.body.classList.contains('expanded'))document.body.classList.remove('expanded');else if(isSmall())navigate('home')}
})
function start(){
 const route=location.hash.slice(1)
 navigate(story.rooms.some(([id])=>id===route)?route:isSmall()?'home':'library')
 if(route==='seeds'){navigate('library');show('seeds')}
}
window.addEventListener('hashchange',start)
start()
