// ===== CHECK ADMIN =====
const user = JSON.parse(localStorage.getItem("user"));

if(!user || user.role !== "admin"){
    window.location.href = "login.html";
}

document.getElementById("usernameDisplay").innerText = "ADMIN: " + user.username;


// ===== DATA =====
let newsList = JSON.parse(localStorage.getItem("newsList")) || [
    {
        id:1,
        title:"ĐỘI TUYỂN TIỀM NĂNG NHẤT LCK 2026",
        image:"images/team.jpeg",
        content:"Tin hot LCK"
    },
    {
        id:2,
        title:"LCK 2026 KHỞI ĐỘNG",
        image:"images/AS26.jpg",
        content:"Mùa giải bắt đầu"
    }
];

localStorage.setItem("newsList", JSON.stringify(newsList));


// ===== RENDER =====
function render(){
    const container = document.getElementById("newsList");

    container.innerHTML = newsList.map(n => `
        <div class="col-md-4">
            <div class="news-card">

                <img src="${n.image}">

                <div class="news-content">
                    <h4>${n.title}</h4>

                    <div class="admin-actions">
                        <button onclick="editNews(${n.id})">✏️</button>
                        <button onclick="deleteNews(${n.id})">❌</button>
                    </div>

                </div>

            </div>
        </div>
    `).join("");
}

render();


// ===== ADD =====
function addNews(){
    const title = prompt("Tiêu đề:");
    const image = prompt("Link ảnh:");
    const content = prompt("Nội dung:");

    const news = {
        id: Date.now(),
        title,
        image,
        content
    }

    newsList.push(news);
    localStorage.setItem("newsList", JSON.stringify(newsList));

    render();
}


// ===== DELETE =====
function deleteNews(id){
    newsList = newsList.filter(n => n.id !== id);

    localStorage.setItem("newsList", JSON.stringify(newsList));

    render();
}


// ===== EDIT =====
function editNews(id){
    const news = newsList.find(n => n.id === id);

    const newTitle = prompt("Sửa tiêu đề:", news.title);

    if(newTitle){
        news.title = newTitle;
    }

    localStorage.setItem("newsList", JSON.stringify(newsList));

    render();
}


// ===== LOGOUT =====
function logout(){
    localStorage.removeItem("user");
    window.location.href = "login.html";
}