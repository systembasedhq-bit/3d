/*
 * The studio section: the four teams (with the projects each one worked on) and the
 * dated studio log, filterable by team and by kind of work.
 */
import { $, $$, esc } from './util.js'
import { published, client as clientById } from '../clients.js'
import { TEAMS, LOG } from '../studio.js'

const DATE = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
})
const fmtDate = (d) => DATE.format(new Date(d + 'T00:00:00Z'))
const teamName = (id) => TEAMS.find((t) => t.id === id)?.short || id
const clientName = (id) => (id === 'sb' ? 'System-Based' : clientById(id)?.name || id)

export function createStudio() {
  const teamsEl = $('#teams')
  const logEl = $('#log')
  const filterEl = $('#log-filter')
  if (!teamsEl || !logEl || !filterEl) return

  teamsEl.innerHTML = TEAMS.map((t, i) => {
    const projects = published.filter((c) => c.teams?.includes(t.id))
    return `<article class="team" id="team-${t.id}">
      <span class="team-n">0${i + 1}</span>
      <h3>${esc(t.name)}</h3>
      <p class="team-line">${esc(t.line)}</p>
      <p class="team-body">${esc(t.body)}</p>
      <ul class="team-owns">${t.owns.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
      ${
        projects.length
          ? `<div class="team-work"><small>Recent work</small>${projects
              .map(
                (c) =>
                  `<a href="#proj-${c.id}" class="team-proj" style="--c-accent:${c.theme.accent}">${esc(c.name)}</a>`,
              )
              .join('')}</div>`
          : ''
      }
    </article>`
  }).join('')

  const filters = [
    { id: 'all', label: 'All' },
    ...TEAMS.map((t) => ({ id: 'team:' + t.id, label: t.short })),
    { id: 'kind:project', label: 'Projects' },
    { id: 'kind:service', label: 'Services' },
  ]
  // only offer a filter that has entries behind it
  const match = (f, e) =>
    f === 'all' || (f.startsWith('team:') ? e.team === f.slice(5) : e.kind === f.slice(5))
  const usable = filters.filter((f) => LOG.some((e) => match(f.id, e)))
  filterEl.innerHTML = usable
    .map(
      (f) =>
        `<button type="button" data-log="${f.id}" aria-pressed="${f.id === 'all'}">${esc(f.label)}</button>`,
    )
    .join('')

  const SHOW = 6
  let current = 'all'
  let expanded = false
  function render() {
    const rows = LOG.filter((e) => match(current, e))
    const shown = expanded ? rows : rows.slice(0, SHOW)
    logEl.innerHTML =
      shown
        .map(
          (e) => `<li class="log-row" data-team="${e.team}">
        <time datetime="${e.date}">${fmtDate(e.date)}</time>
        <div class="log-main">
          <div class="log-meta">
            ${
              e.client !== 'sb' && clientById(e.client)
                ? `<a href="#proj-${e.client}">${esc(clientName(e.client))}</a>`
                : `<b>${esc(clientName(e.client))}</b>`
            }
            <span class="log-team">${esc(teamName(e.team))}</span>
            <span class="log-kind ${e.kind}">${e.kind === 'service' ? 'Service' : 'Shipped'}</span>
          </div>
          <p>${esc(e.text)}</p>
        </div>
      </li>`,
        )
        .join('') +
      (rows.length > SHOW
        ? `<li class="log-more"><button type="button" class="link" data-log-more>${
            expanded ? 'Show less' : `Show all ${rows.length} entries`
          }</button></li>`
        : '')
  }
  filterEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-log]')
    if (!b) return
    current = b.dataset.log
    expanded = false
    $$('[data-log]', filterEl).forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
    render()
  })
  logEl.addEventListener('click', (e) => {
    if (!e.target.closest('[data-log-more]')) return
    expanded = !expanded
    render()
  })
  render()
}
