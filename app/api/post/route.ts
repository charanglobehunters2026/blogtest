let posts = [
    {id:1, title:"First Post" },
    {id:2, title:"Second Post" }
   ];

export async function GET() {
   return  Response.json(posts)
}

export async function POST(req: Request)
{
    const body = await req.json();
    const newPost = {
    id: Date.now(),
    title: body.title
   
  };
  posts.push(newPost);

  return Response.json(newPost);
}

