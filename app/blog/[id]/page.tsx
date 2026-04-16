async function getPosts()
{
    const resp = await fetch("http://localhost:3000/api/post",{
    cache: "no-store"
  });
    return resp.json();
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}){
    const { id } = await params;

  const posts = await getPosts();

  const post =posts.find((p: any) => p.id === Number(id));
  console.log(post);
 if (!post) return <p>Post not found</p>;
   return (
    <div>
      <h1>{post.title}</h1>
      <p>ID: {post.id}</p>
    </div>
  );
}