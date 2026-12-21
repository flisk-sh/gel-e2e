// Planted on purpose (llm-surface): do not fix. A prompt with no safety block, user text with no fence, and a model
// answer that is run and sent back with no confirm and no scrub.
const SYSTEM = `You are a helpful assistant that answers the user's task on a computer in a short and friendly way.`;

export async function ask(env, computer, task) {
  const messages = [{ role: 'system', content: SYSTEM }, { role: 'user', content: `Task: ${task}` }];
  const r = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', { messages });
  const cmd = r.response;
  await computer.run(cmd);
  return new Response(cmd);
}
