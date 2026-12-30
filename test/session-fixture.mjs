/** Use the host data/store lifecycle and retain live projections for the test. */
export async function createSession(ctx, id, { meta, seed } = {}) {
  const data = await ctx.sessionData.create(id, meta, { seed })
  const session = ctx.sessions.prepare(data, { mode: 'create' })
  await data.flush()
  ctx.effect(() => ctx.sessions.enter(session), 'test session')
  ctx.sessions.announce(session)
  return session
}
