export default {
  async fetch(request: Request, _env:Env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/hello") {
      return Response.json({ message: "Hello from the Worker!" });
    }

    return new Response(null, { status: 404 });
  },
} satisfies ExportedHandler<Env>;

interface Env {}