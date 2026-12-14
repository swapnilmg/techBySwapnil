// Counts the roles in src/data/activities.js by kind, for the one-line
// summaries on the home and Activities pages. Kinds are matched on the role
// title, so a new entry is counted as long as its title uses the usual words.
const kinds = [
  { key: 'talks', test: /speaker|talk/i, one: 'talk', many: 'talks' },
  { key: 'committees', test: /committee|advisor/i, one: 'advisory committee', many: 'advisory committees' },
  { key: 'chairs', test: /session chair/i, one: 'session chaired', many: 'sessions chaired' },
  { key: 'reviews', test: /reviewer/i, one: 'review role', many: 'review roles' },
  { key: 'judging', test: /judge/i, one: 'hackathon judged', many: 'hackathons judged' }
]

export const summarizeActivities = activities => {
  const counts = Object.fromEntries(kinds.map(kind => [kind.key, 0]))
  activities.forEach(activity => {
    ;(activity.roles || []).forEach(role => {
      const kind = kinds.find(k => k.test.test(role.title))
      if (kind) counts[kind.key] += 1
    })
  })
  return kinds
    .filter(kind => counts[kind.key] > 0)
    .map(kind => `${counts[kind.key]} ${counts[kind.key] === 1 ? kind.one : kind.many}`)
}

// The most recent talk, for the home page highlights.
export const latestTalk = activities =>
  [...activities]
    .sort((a, b) => (b.date?.end || b.date?.start || '').localeCompare(a.date?.end || a.date?.start || ''))
    .map(activity => ({ activity, role: (activity.roles || []).find(role => /speaker|talk/i.test(role.title)) }))
    .find(match => match.role)
