async function getPosts()
{
    const resp = await fetch("http://localhost:3000/api/post",{
    cache: "no-store"
  });
    return resp.json();
}

export default async function BlogPage()
{
   const posts = await getPosts();
   return(
        <div>
            <h1>Blog</h1>
            {
                 posts.map(p =>(
                    <div key={p.id}>
                    <h2>{ p.title }</h2>
                    </div>
                 ))
            }
        </div>
   );
}

