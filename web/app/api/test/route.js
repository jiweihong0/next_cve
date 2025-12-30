export async function POST(req) {
    const data = await req.text();
    console.log("Received:", data);
    return new Response("OK");
   }