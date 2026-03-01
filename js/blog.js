fetch("data/blog.json")
.then(res => res.json())
.then(data => {

const container = document.getElementById("blog-container")

if(!container) return

data.forEach(post => {

container.innerHTML += `
<div class="card blog-card">
<h3>${post.title}</h3>
<p>${post.desc}</p>
<a href="blog-post.html">Read More</a>
</div>
`

})

})