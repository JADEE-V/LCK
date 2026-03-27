const news = [

{
id:1,
title:"ĐỘI TUYỂN TIỀM NĂNG NHẤT LCK 2026",
image:"https://picsum.photos/800/400",
content:"DWG KIA được đánh giá là đội tuyển mạnh nhất tại LCK 2026."
},

{
id:2,
title:"LCK 2026 KHỞI ĐỘNG",
image:"https://picsum.photos/801/400",
content:"Mùa giải LCK 2026 chính thức khởi tranh."
},

{
id:3,
title:"LCK CUP 2026",
image:"https://picsum.photos/802/400",
content:"Thể thức thi đấu năm nay có nhiều thay đổi."
}

]

const url = new URLSearchParams(window.location.search)

const id = url.get("id")

const article = news.find(n=>n.id==id)

if(article){

document.getElementById("title").innerText = article.title
document.getElementById("image").src = article.image
document.getElementById("content").innerText = article.content

}