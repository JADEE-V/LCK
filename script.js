// ===== LOGIN =====
async function submitLogin(){

    let username = document.getElementById("username").value
    let password = document.getElementById("password").value

    const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
    })

    const data = await res.json()

    if(data.success){

        localStorage.setItem("user", JSON.stringify(data.user))

        alert("Đăng nhập thành công")

        // 🔥 quay về trang trước (nếu có)
        let redirect = localStorage.getItem("redirect")

        if(redirect){
            localStorage.removeItem("redirect")
            window.location.href = redirect
        } else {
            // 🔥 reload trang hiện tại
            window.location.reload()
        }

    } else {
        alert("Sai tài khoản hoặc mật khẩu")
    }
}
// ===== HERO BUTTON =====
function checkLoginUI(){

    const user = JSON.parse(localStorage.getItem("user"))

    if(user){

        // đổi nút đăng nhập
        const loginBtn = document.querySelector(".login-btn")

        if(loginBtn){
            loginBtn.innerText = "Đăng xuất"
            loginBtn.onclick = logout
        }

        // nếu admin → hiện nút admin
        if(user.role === "admin"){
            const nav = document.querySelector("nav")
            nav.innerHTML += `<a href="admin.html">ADMIN</a>`
        }

    }
}
function watch(){
    window.location.href="T1.html"
}
function logout(){
    localStorage.removeItem("user")
    window.location.reload()
}

// ===== LOAD NEWS (QUAN TRỌNG NHẤT) =====
function openArticle(id){
    window.location.href = "tintuc1.html?id=" + id;
}
async function loadNews(){

    const res = await fetch("http://localhost:3000/news")
    const data = await res.json()

    let html = ""

    // lấy user
    const user = JSON.parse(localStorage.getItem("user"))
    const isAdmin = user && user.role === "admin"

    data.forEach(news => {

        html += `
        <div class="news-card">

            <a href="article.html?id=${news.id}">
                <img src="${news.image}">
            </a>

            <div class="news-content">
                <div class="news-title">${news.title}</div>
                <div class="news-date">${news.created_at}</div>
            </div>

            ${isAdmin ? `
            <div class="admin-actions">
                <button onclick="deleteNews(${news.id})">Xóa</button>
            </div>
            ` : ""}

        </div>
        `
    })

    document.getElementById("newsContainer").innerHTML = html
}


// ===== XOÁ NEWS (ADMIN) =====
async function deleteNews(id){

    if(!confirm("Xóa bài này?")) return

    await fetch(`http://localhost:3000/news/${id}`, {
        method: "DELETE"
    })

    alert("Đã xóa")

    loadNews()
}


// ===== AUTO LOAD KHI VÀO TRANG =====
window.onload = function(){

    if(document.getElementById("newsContainer")){
        loadNews()
    }

}
app.post("/login", (req, res) => {

    const { username, password } = req.body

    if(username === "admin" && password === "123"){
        return res.json({
            success: true,
            user: {
                username: "admin",
                role: "admin"
            }
        })
    }

    if(username === "user" && password === "123"){
        return res.json({
            success: true,
            user: {
                username: "user",
                role: "user"
            }
        })
    }

    res.json({ success: false })
})
window.onload = function(){

    checkLoginUI()

    if(document.getElementById("newsContainer")){
        loadNews()
    }

}

function logout(){
    localStorage.removeItem("user");
    window.location.href = "login.html";
}