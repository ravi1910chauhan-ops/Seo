export async function POST(req: Request) {
  try {
    const body = await req.json();

    return new Response(`
      BODY: ${JSON.stringify(body)}
    `);
  } catch (e) {
    return new Response("JSON ERROR: " + e);
  }
}
