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
  {
    "id": "english4u",
    "name": "English4U",
    "mark": "book",
    "stack": "React,TypeScript,ASP.NET Core 9,MySQL,FastAPI,Faster Whisper,Gemini",
    "vi": {
      "title": "Nền tảng luyện thi IELTS tích hợp AI",
      "caption": "Trang chủ English4U và phần nghe thử câu hỏi của James",
      "summary": "Mình tự xây dựng English4U từ giao diện luyện bốn kỹ năng IELTS đến API quản lý bài thi, dịch vụ chấm bài và trang quản trị.",
      "heading": "Xem lại từng câu sau khi thi",
      "problem": "Với Speaking, học viên cần biết mình đã trả lời thế nào ở từng câu. Với Writing, một điểm tổng chưa cho biết bài viết cần sửa ở đâu.",
      "work": [
        {
          "feature": "Speaking",
          "description": "Mình xây dựng phòng thi với giám khảo 3D, đồng hồ chuẩn bị và ghi âm theo câu hỏi. Dịch vụ Python dùng Faster Whisper để chuyển lời nói thành văn bản. Học viên có thể chọn từng câu để xem lại phần trả lời và phân tích phát âm, ngữ pháp, từ vựng."
        },
        {
          "feature": "Writing",
          "description": "Mình tách phản hồi theo từng bài viết, hiển thị điểm và nhận xét theo bốn tiêu chí IELTS, kèm gợi ý sửa lỗi. Học viên có thể hỏi thêm trợ lý AI ngay trong màn hình xem lại bài."
        },
        {
          "feature": "Quản lý đề thi",
          "description": "Mình làm công cụ tạo đề từ PDF và quản lý phiên bản đề trên cả React lẫn ASP.NET Core. Khi quản trị viên sửa đề đã phát hành, hệ thống lưu thay đổi vào bản nháp riêng."
        }
      ],
      "example": "Điều gì xảy ra khi đáp án thay đổi?",
      "result": "Ví dụ, học viên đang làm đề có đáp án A thì quản trị viên sửa thành C và phát hành bản mới. Lượt đang làm vẫn chấm theo A, lượt thi lại dùng C. Mình viết kiểm thử cho cả việc tiếp tục bài đang làm và xem lại điểm cũ."
    },
    "en": {
      "title": "AI-powered IELTS practice",
      "caption": "English4U homepage with a sample question from James",
      "summary": "I built English4U end to end, including practice for all four IELTS skills, the exam API, scoring service and admin tools.",
      "heading": "Reviewing an attempt question by question",
      "problem": "Speaking practice calls for a way to revisit each response. A single Writing score gives learners little guidance on which part of an essay to revise.",
      "work": [
        {
          "feature": "Speaking",
          "description": "I built a timed speaking room with a 3D examiner and recorded each answer separately. The Python service uses Faster Whisper to transcribe speech. Learners can select a question and review the transcript alongside pronunciation, grammar and vocabulary analysis."
        },
        {
          "feature": "Writing",
          "description": "I grouped scores and comments by task and IELTS criterion, displayed suggested corrections and added an AI tutor to the review screen."
        },
        {
          "feature": "Exam management",
          "description": "I built a PDF importer and implemented exam versioning in React and ASP.NET Core. Editing a published exam saves changes to a separate draft."
        }
      ],
      "example": "What if an answer key changes?",
      "result": "If an editor changes A to C and publishes a new version during a test, the current attempt still uses A. Retakes use C. I wrote tests for resuming an attempt and reviewing a completed score after a new version goes live."
    }
  },
  {
    "id": "doccontrol",
    "name": "DocControl",
    "mark": "doc",
    "stack": "React 19,TypeScript,React Flow,SignalR",
    "vi": {
      "title": "Quản lý tài liệu và vòng đời hợp đồng",
      "caption": "Bảng tổng quan hợp đồng theo giai đoạn và thời hạn",
      "summary": "Mình phát triển phần lớn frontend của DAT-DC, từ nhập hợp đồng và chỉnh sửa tài liệu đến kiểm tra giấy ủy quyền, trình phê duyệt và ký số.",
      "heading": "Giữ biểu mẫu và văn bản hợp đồng khớp nhau",
      "problem": "Một bảng trong hợp đồng có thể được sửa ở hai nơi, trên biểu mẫu nhập liệu hoặc ngay trong trình soạn thảo Kindy. Nếu chỉ cập nhật một chiều, bản xem trước có thể khác dữ liệu người dùng vừa nhập.",
      "work": [
        {
          "feature": "Đồng bộ bảng hai chiều",
          "description": "Mình đồng bộ nội dung bảng giữa biểu mẫu và Kindy, so sánh tiêu đề, hàng và từng ô trước khi cập nhật để tránh ghi lại cùng một thay đổi."
        },
        {
          "feature": "Nhập và kiểm tra hồ sơ",
          "description": "Mình làm giao diện tải hợp đồng lên, hiển thị bản tóm tắt và các trường AI trích xuất. Mình cũng tích hợp tra cứu đối tác theo mã số thuế, kiểm tra giấy ủy quyền và cảnh báo khi giấy sắp hết hạn."
        },
        {
          "feature": "Rà soát và ký",
          "description": "Mình tích hợp bình luận có nhắc tên đồng nghiệp, hiển thị thay đổi trong văn bản và xử lý giao diện ký qua USB Token hoặc MISA."
        }
      ],
      "example": "Ví dụ khi sửa hợp đồng",
      "result": "Người soạn có thể sửa một ô ngay trong văn bản rồi quay lại biểu mẫu để kiểm tra giá trị mới. Nếu sửa tiếp từ biểu mẫu, bảng trong tài liệu cũng cập nhật theo."
    },
    "en": {
      "title": "Document and contract management",
      "caption": "Contract lifecycle and term overview",
      "summary": "I developed most of the DAT-DC frontend, from importing and editing contracts to checking powers of attorney, routing approvals and digital signing.",
      "heading": "Keeping contract forms and documents in sync",
      "problem": "Users can edit a contract table in a form or directly in the Kindy editor. A one-way update could leave the preview out of step with the latest edit.",
      "work": [
        {
          "feature": "Two-way table sync",
          "description": "I synchronized tables between the form and Kindy, comparing headers, rows and cell values before applying an update to avoid rewriting unchanged data."
        },
        {
          "feature": "Contract intake",
          "description": "I built the upload interface and displayed AI summaries and extracted fields. I integrated partner lookup by tax ID, power-of-attorney checks and expiry warnings."
        },
        {
          "feature": "Review and signing",
          "description": "I integrated comment mentions, highlighted document changes and implemented signing interfaces for USB tokens and MISA."
        }
      ],
      "example": "Editing a contract",
      "result": "An author can change a cell in the document and check the new value in the form. Editing the form in turn updates the table in the document."
    }
  },
  {
    "id": "dss",
    "name": "Mebisoft DSS",
    "mark": "chart",
    "stack": "React,TypeScript,SIP,VoIP",
    "vi": {
      "title": "CRM và tổng đài chăm sóc khách hàng",
      "caption": "Phân tích sắc thái cuộc gọi trong 14 ngày",
      "summary": "Mình phát triển frontend cho quản lý nhân viên, vận hành chat đa kênh, gọi điện và phân tích cuộc gọi. Mình cũng tích hợp kết quả AI vào Demo 360.",
      "heading": "Từ phân ca đến xem lại cuộc gọi",
      "problem": "Quản lý cần biết ai trực chat. Nhân viên cần xem lịch sử khách hàng khi tiếp nhận hội thoại. Sau cuộc gọi, nhóm cần đối chiếu nhận xét của AI với lời nói của từng bên.",
      "work": [
        {
          "feature": "Nhân viên và vận hành chat",
          "description": "Mình làm giao diện quản lý nhân viên, duyệt đăng ký và thiết lập lịch trực. Trong hộp thư đa kênh, mình tích hợp trạng thái hội thoại, gợi ý từ AI và thao tác chuyển cuộc trò chuyện sang nhân viên."
        },
        {
          "feature": "Gọi và phân tích cuộc gọi",
          "description": "Mình xây dựng bàn phím SIP, lịch gọi lại và lịch sử cuộc gọi. Mình kết nối API để hiển thị biểu đồ sắc thái, bản chép lời tách theo người nói và phần phân tích của AI."
        },
        {
          "feature": "Demo 360",
          "description": "Mình tích hợp dữ liệu từ API vào hồ sơ khách hàng, gồm tóm tắt của AI, điểm phù hợp, lịch sử tương tác và gợi ý hành động tiếp theo."
        }
      ],
      "example": "Khi cần kiểm tra một cuộc gọi",
      "result": "Quản lý có thể xem xu hướng 14 ngày và đọc lại từng lượt trao đổi trong bản chép lời để kiểm tra nhận xét của AI trước khi đánh giá cuộc gọi."
    },
    "en": {
      "title": "Sales CRM and contact center",
      "caption": "Call sentiment over 14 days",
      "summary": "I built frontend modules for employee management, omnichannel chat, calling and call analytics. I also integrated AI results into the Demo 360 interface.",
      "heading": "From shift scheduling to call review",
      "problem": "Managers need to schedule chat coverage. Agents need the context of a conversation at handoff. After a call, reviewers need to compare AI insights with what each speaker said.",
      "work": [
        {
          "feature": "Staff and chat operations",
          "description": "I built employee management, registration approval and shift scheduling interfaces. I integrated conversation status, AI suggestions and agent handoff into the shared inbox."
        },
        {
          "feature": "Calling and analytics",
          "description": "I built a SIP dial pad, callback scheduling and call history. I connected the analytics API to sentiment charts, speaker-separated transcripts and AI insights."
        },
        {
          "feature": "Demo 360",
          "description": "I mapped API responses to the customer profile, including AI summaries, fit scores, interaction history and suggested next actions."
        }
      ],
      "example": "Reviewing a call",
      "result": "Supervisors can check a 14-day trend and compare the AI assessment of a call with each speaker’s words in the transcript."
    }
  },
  {
    "id": "mebifarm",
    "name": "MebiFarm CMS",
    "mark": "bag",
    "stack": "E-commerce,CMS,B2B,B2C",
    "vi": {
      "title": "Quản trị thương mại đa kênh",
      "caption": "Danh mục sản phẩm và bộ lọc tồn kho trên môi trường phát triển",
      "summary": "Mình làm frontend cho bốn phân hệ của MebiFarm CMS gồm quản lý sản phẩm, tiếp thị và khuyến mãi, cộng tác viên và thẻ thành viên.",
      "heading": "Thiết lập ưu đãi đúng đối tượng",
      "problem": "Khi mở chương trình bán hàng, đội vận hành cần chọn mặt hàng và hình thức khuyến mãi. Chiết khấu của cộng tác viên và điểm tích lũy của khách mua hàng lại phụ thuộc vào hai hệ thống phân hạng riêng.",
      "work": [
        {
          "feature": "Sản phẩm và khuyến mãi",
          "description": "Mình làm giao diện quản lý mã hàng, danh mục, quà tặng và lựa chọn sản phẩm hiển thị tại điểm bán. Ở phần tiếp thị, mình xây dựng các màn hình cấu hình chiến dịch, voucher, combo và banner."
        },
        {
          "feature": "Cộng tác viên",
          "description": "Mình phát triển danh sách cộng tác viên, màn hình duyệt đăng ký và phần thiết lập mức chiết khấu theo hạng."
        },
        {
          "feature": "Thẻ thành viên",
          "description": "Mình làm giao diện cấu hình quy tắc tích điểm và hệ số nhân điểm cho bốn hạng thẻ."
        }
      ],
      "example": "Ví dụ khi chạy chương trình bán hàng",
      "result": "Nhân viên có thể thiết lập một combo cho chiến dịch, chỉnh mức chiết khấu của một hạng cộng tác viên và quản lý riêng hệ số tích điểm của từng hạng thẻ khách hàng."
    },
    "en": {
      "title": "Omnichannel commerce management",
      "caption": "Product catalog and inventory filters in development",
      "summary": "I built the frontend for four MebiFarm CMS modules covering products, marketing and promotions, affiliates and membership cards.",
      "heading": "Applying the right incentive",
      "problem": "Operations staff choose products and offers for each campaign. Affiliate discounts and customer loyalty points depend on separate tier systems.",
      "work": [
        {
          "feature": "Products and promotions",
          "description": "I built screens for SKUs, categories, gifts and point-of-sale visibility, along with campaign, voucher, bundle and banner settings."
        },
        {
          "feature": "Affiliates",
          "description": "I developed the affiliate directory, registration approval interface and discount settings by rank."
        },
        {
          "feature": "Membership cards",
          "description": "I built controls for earning rules and point multipliers across four membership tiers."
        }
      ],
      "example": "Running a campaign",
      "result": "Staff can configure a bundle, adjust one affiliate tier’s discount and manage the point multiplier for each customer membership tier separately."
    }
  }
]
let en = false
const tags = list => list.split(',').map(t=>`<span>${t}</span>`).join('')
$('.tags').innerHTML=tags($('.tags').textContent)
const dialog=$('dialog')
const localPreview=location.protocol==='file:' || ['localhost','127.0.0.1','[::1]'].includes(location.hostname)
const originals=new Set()
function projectImage(id){
 return (originals.has(id)?'private-previews/':'projects/')+id+'.png'
}
if(localPreview){
 for(const {id} of projects.slice(1)){
  const photo=new Image()
  photo.onload=()=>{
   originals.add(id)
   document.querySelectorAll(`img[src="projects/${id}.png"],a[href="projects/${id}.png"]`).forEach(el=>{
    el.setAttribute(el.tagName==='IMG'?'src':'href',projectImage(id))
   })
  }
  photo.src='private-previews/'+id+'.png'
 }
}
function render(){
 $('.grid').innerHTML=projects.map(({name,mark,stack,id,vi,en:english})=>{
 const c=en?english:vi
 return `<article>
 <button class="cover" aria-label="${en?'View project':'Xem dự án'} ${name}">
 <span class="logo">${icon(mark)}${name}</span><span class="circle">${icon('out')}</span>
 <img src="${projectImage(id)}" width="1848" height="956" alt="${c.caption}" loading="lazy"></button>
 <h3>${c.title}</h3><p>${c.summary}</p><div class="tags">${tags(stack)}</div>
 <button class="more">${en?'View details':'Xem chi tiết'} →</button></article>`
 }).join('')
 document.querySelectorAll('.grid article').forEach((card,i)=>{
 card.querySelectorAll('button').forEach(btn=>btn.onclick=()=>showProject(i))
 })
}
function showProject(i){
 const {name,stack,id,vi,en:english}=projects[i]
 const c=en?english:vi
 const src=projectImage(id)
 $('#details').innerHTML=`
 <small>${i?'Mebisoft · Frontend':en?'Personal project · Full-stack':'Dự án cá nhân · Full-stack'}</small>
 <h1 id="title">${name}</h1><p>${c.summary}</p><div class="tags">${tags(stack)}</div>
 <figure><a href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${c.caption}"></a>
 <figcaption>${c.caption}
 <a href="${src}" target="_blank" rel="noopener">${en?'Full size':'Phóng to'} ${icon('out')}</a></figcaption></figure>
 <h2>${c.heading}</h2><p>${c.problem}</p>
 <h2>${en?'My contribution':'Phần mình phụ trách'}</h2>
 <ul>${c.work.map(({feature,description})=>`<li><strong>${feature}</strong> ${description}</li>`).join('')}</ul>
 <div class="outcome"><h2>${c.example}</h2><p>${c.result}</p></div>`+
 (i?'':`<div class="buttons"><a class="btn blue" href="https://www.english4you.id.vn">${en?'Visit site':'Xem website'} ${icon('out')}</a><a href="https://github.com/mtri9904/English4U">GitHub ${icon('out')}</a></div>`)
 dialog.showModal()
 dialog.scrollTop=0
}
render()
$('#lang').onclick=()=>{
 en=!en
 document.documentElement.lang=en?'en':'vi'
 $('#lang span').textContent=en?'EN':'VI'
 $('#lang').ariaLabel=en?'Chuyển sang tiếng Việt':'Switch to English'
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
