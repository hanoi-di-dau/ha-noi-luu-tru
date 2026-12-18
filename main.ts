const html = await Deno.readTextFile(new URL("./index.html", import.meta.url));
const image = await Deno.readFile(new URL("./khach-san-ha-noi.jpg", import.meta.url));

Deno.serve((request: Request) => {
  const url = new URL(request.url);
  if (url.pathname === "/" || url.pathname === "/index.html") {
    return new Response(html, {
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
  if (url.pathname === "/khach-san-ha-noi.jpg") {
    return new Response(image, {
      headers: {
        "content-type": "image/jpeg",
        "cache-control": "public, max-age=86400",
      },
    });
  }
  return new Response("Không tìm thấy trang", {
    status: 404,
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
});
