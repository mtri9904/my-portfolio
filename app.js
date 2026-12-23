const $ = selector => document.querySelector(selector)
const paths = {
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
 out:'M5 19 19 5M6 5h13v13', down:'M12 3v18m-7-7 7 7 7-7',
 download:'M12 2v13m-5-5 5 5 5-5M3 15v5q0 1 2 1h14q2 0 2-1v-5',
 mail:'M2 6q0-2 2-2h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2ZM3 6l9 7 9-7',
 pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 github:'M9 22v-4c-4 1-4-2-6-2m12 6v-4q0-2-1-2.5 7-.5 7-7 0-2-2-4 1-2 0-3-2 0-4 1a12 12 0 0 0-6 0q-2-1-4-1-1 1 0 3-2 2-2 4 0 6.5 7 7-1 .5-1 2.5',
 menu:'M2 5h20M2 12h20M2 19h20',
 book:'M12 7Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 2v13',
 doc:'M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6m-6 4h4',
 chart:'M4 20v-7m8 7V4m8 16V9',
 bag:'M4 7h16l2 14H2ZM8 10V6a4 4 0 1 1 8 0v4'
}
const icon = name => `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`
document.querySelectorAll('i').forEach(i=>i.outerHTML=icon(i.dataset.icon))
const projects = [
 ['English4U','book','React,ASP.NET Core 9,MySQL,Gemini','Nền tảng luyện thi IELTS tích hợp AI','AI-powered IELTS practice',
 'Mình tự thiết kế, lập trình và triển khai nền tảng luyện cả bốn kỹ năng IELTS. Người học có thể thi nói với giám khảo 3D, luyện nghe chép chính tả và hỏi trợ lý AI trong lúc học.',
 'I designed, built and deployed a practice platform for all four IELTS skills. Learners can take a speaking test with a 3D examiner, practice dictation and ask an AI tutor for help.',
 'Backend chuyển đề PDF thành bài thi và tự chuyển mô hình khi dịch vụ AI chạm giới hạn yêu cầu.',
 'The backend converts PDFs into exams and switches models when an AI provider hits its rate limit.'],
 ['DocControl','doc','React 19,TypeScript,React Flow,SignalR','Quản lý tài liệu và vòng đời hợp đồng','Document and contract management',
 'Tại Mebisoft, mình xây dựng phần lớn giao diện DAT-DC, từ soạn hợp đồng với AI, bình luận và xem thay đổi đến cấu hình quy trình duyệt nhiều bước.',
 'At Mebisoft I built most of the DAT-DC frontend, including AI-assisted drafting, comments, change tracking and a visual editor for multi-step approvals.',
 'Mình tích hợp đăng nhập Microsoft Entra ID, ký số và thông báo thời gian thực.',
 'I integrated Microsoft Entra ID sign-in, digital signing workflows and real-time notifications.'],
 ['Mebisoft DSS','chart','React,TypeScript,VoIP','CRM và tổng đài chăm sóc khách hàng','Sales CRM and contact center',
 'Mình phát triển hộp thư đa kênh, giao diện gọi điện và màn hình Customer 360 để nhân viên xem lịch sử tương tác ngay khi nhận cuộc gọi.',
 'I built the omnichannel inbox, softphone UI and Customer 360 view so agents can see past interactions when a call comes in.',
 'Giao diện phân tích cuộc gọi hiển thị bản ghi theo người nói, xu hướng cảm xúc và gợi ý từ AI.',
 'The call analytics UI shows speaker-separated transcripts, sentiment trends and AI recommendations.'],
 ['MebiFarm CMS','bag','E-commerce,CMS,B2B,B2C','Hệ thống quản trị thương mại đa kênh','Omnichannel commerce management',
 'Mình xây dựng bốn phân hệ quản lý sản phẩm, khuyến mãi, cộng tác viên và thẻ thành viên tại Mebisoft.',
 'At Mebisoft I built four modules for products, promotions, affiliates and membership cards.',
 'Các màn hình cho phép cấu hình sản phẩm tại điểm bán, điều kiện voucher và quy tắc tích điểm theo hạng thành viên.',
 'The interfaces support point-of-sale visibility, voucher conditions and tiered loyalty rules.']
]
let en = false
const tags = list => list.split(',').map(t=>`<span>${t}</span>`).join('')
$('.tags').innerHTML=tags($('.tags').textContent)
function render(){
 $('.grid').innerHTML=projects.map(([name,mark,stack,vi,english],i)=>`
 <article><button class="cover" aria-label="${en?'View':'Xem'} ${name}">
 <span class="logo">${icon(mark)}${name}</span><span class="circle">${icon('out')}</span>
 <span class="screen" aria-hidden="true"><small>● ● ●</small><b>${['IELTS Practice','Contract overview','Call analytics','Product catalog'][i]}</b>
 ${preview(i)}</span></button>
 <h3>${en?english:vi}</h3><div class="tags">${tags(stack)}</div></article>`).join('')
 document.querySelectorAll('.cover').forEach((btn,i)=>btn.onclick=()=>{
 const p=projects[i]
 $('#details').innerHTML=`<h1 id="title">${p[0]}</h1><div class="tags">${tags(p[2])}</div><p>${p[en?6:5]}</p><p>${p[en?8:7]}</p>`+(i?'':`<div class="buttons"><a class="btn blue" href="https://www.english4you.id.vn">${en?'Visit site':'Xem website'} ${icon('out')}</a><a href="https://github.com/mtri9904/English4U">GitHub ${icon('out')}</a></div>`)
 $('dialog').showModal()
 })
}
function preview(i){
 if(i===1)return ['Service agreement','Purchase order','Sales contract'].map((v,j)=>
  `<span class="contract">${icon('doc')}${v}<em>${['In review','Signed','Draft'][j]}</em></span>`).join('')
 if(i===2)return `<svg viewBox="0 0 300 76" width="100%"><path fill="#ece5ff" d="M0 60 30 32 60 43 90 24 120 40 150 19 180 23 210 9 240 28 270 17 300 3V76H0Z"/><path fill="none" stroke="#7040cf" stroke-width="3" d="M0 60 30 32 60 43 90 24 120 40 150 19 180 23 210 9 240 28 270 17 300 3"/></svg>`
 const labels=i?['Products','Orders','Members']:['Listening','Reading','Writing','Speaking']
 return `<span class="tiles">${labels.map((v,j)=>`<span>${v}<strong>${i?[128,36,92][j]:'0'+(j+1)}</strong></span>`).join('')}</span>`
}
render()
$('#lang').onclick=()=>{
 en=!en
 document.documentElement.lang=en?'en':'vi'
 $('#lang span').textContent=en?'EN':'VI'
 $('#lang').ariaLabel=en?'Chuyển sang tiếng Việt':'Switch to English'
 $('#cv').href='cv-vo-minh-tri-jake-'+(en?'en':'vi')+'.pdf'
 document.querySelectorAll('[data-en]').forEach(el=>{
 el.dataset.vi ??= el.textContent
 el.textContent=en?el.dataset.en:el.dataset.vi
 })
 render()
}
function menu(open){
 $('#nav').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
}
$('#menu').onclick=()=>{
 const open=!$('#nav').classList.contains('open')
 menu(open)
 if(open)$('#nav a').focus()
}
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && $('#nav').classList.contains('open')){
  menu(false)
  $('#menu').focus()
 }
})
function highlight(){
 const links=[...document.querySelectorAll('nav a')]
 const active=links.filter(a=>$(a.hash).getBoundingClientRect().top<150).pop()
 links.forEach(a=>a.classList.toggle('current',a===active))
}
addEventListener('scroll',highlight,{passive:true})
highlight()
