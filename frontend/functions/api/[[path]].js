export async function onRequest(context) {
  const url = new URL(context.request.url)
  url.hostname = 'warikan-e86e.onrender.com'
  url.port = ''
  url.protocol = 'https:'
  return fetch(url.toString(), context.request)
}
