export async function onRequest(context) {
  const url = new URL(context.request.url);
  const lat = url.searchParams.get("lat");
  const lon = url.searchParams.get("lon");
  const alt = url.searchParams.get("alt");

  if (!lat || !lon) {
    return new Response("Missing lat/lon", { status: 400 });
  }

  const workerURL = `https://atc-resolver.mavricgp.workers.dev/resolve?lat=${lat}&lon=${lon}&alt=${alt}`;

  try {
    const response = await fetch(workerURL);
    const text = await response.text();
    return new Response(text, { status: 200 });
  } catch (err) {
    return new Response("Worker error", { status: 500 });
  }
}