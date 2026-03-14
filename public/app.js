const postsDiv = document.getElementById("posts")
const form = document.getElementById("postForm")

async function loadPosts(){
 const res = await fetch("/api/posts")
 const posts = await res.json()

 postsDiv.innerHTML = posts.map(post => `
  <div class="card">
    <h3>${post.title}</h3>
    <p>${post.content}</p>
    <button data-id="${post._id}">Delete</button>
  </div>
 `).join("")
}

form.addEventListener("submit", async (e)=>{
 e.preventDefault()

 const formData = new FormData(form)
 const data = Object.fromEntries(formData)

 await fetch("/api/posts",{
  method:"POST",
  headers:{
   "Content-Type":"application/json"
  },
  body:JSON.stringify(data)
 })

 loadPosts()
})

postsDiv.addEventListener("click", async (e)=>{
 if(e.target.tagName === "BUTTON"){
  const id = e.target.dataset.id
  await fetch(`/api/posts/${id}`,{
   method:"DELETE"
  })
  loadPosts()
 }
})

loadPosts()
