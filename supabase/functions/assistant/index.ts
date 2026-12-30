// Server side only, so the Claude API key never reaches the browser.
// TODO: check the signed-in user, rate limit, query places, then call the Claude API
// using Deno.env.get('ANTHROPIC_API_KEY').
Deno.serve(() => new Response('Not implemented', { status: 501 }))
