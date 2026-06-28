import { useState, useEffect, useRef } from 'react'
import {
  Search, Cloud, CloudSun, Sun, CloudRain, CloudSnow,
  CloudFog, CloudLightning, Moon, Umbrella, Wind,
  Compass, Thermometer, Mail, Loader2,
} from 'lucide-react'
import skyline from './assets/skyline.jpg'
import heatwaveImg from './assets/heatwave.jpg'
import { searchLocations, completionSuffix } from './lib/locationSearch.js'

const ICONS = {
  clear: Sun, partly: CloudSun, cloudy: Cloud,
  rain: CloudRain, thunder: CloudLightning,
  snow: CloudSnow, fog: CloudFog, night: Moon,
}
const ICON_TINT = {
  clear: '#fbbf24', partly: '#e2e8f0', cloudy: '#cbd5e1',
  rain: '#009AD8', thunder: '#c4b5fd', snow: '#bae6fd',
  fog: '#94a3b8', night: '#e2e8f0',
}
const NAV_ITEMS = ['Home', 'News', 'Contact']

function codeToIcon(code, isDay = true) {
  if (code === 0) return isDay ? { key: 'clear', label: 'Clear' } : { key: 'night', label: 'Clear Night' }
  if (code === 1 || code === 2) return { key: 'partly', label: 'Partly Cloudy' }
  if (code === 3) return { key: 'cloudy', label: 'Cloudy' }
  if (code === 45 || code === 48) return { key: 'fog', label: 'Fog' }
  if (code >= 51 && code <= 67) return { key: 'rain', label: 'Rain' }
  if (code >= 71 && code <= 77) return { key: 'snow', label: 'Snow' }
  if (code >= 80 && code <= 82) return { key: 'rain', label: 'Rain Showers' }
  if (code >= 85 && code <= 86) return { key: 'snow', label: 'Snow Showers' }
  if (code >= 95) return { key: 'thunder', label: 'Thunderstorm' }
  return { key: 'cloudy', label: 'Cloudy' }
}
function degToCompass(deg) {
  const dirs = ['North','North-East','East','South-East','South','South-West','West','North-West']
  return dirs[Math.round(deg / 45) % 8]
}
function formatDate(d) {
  return {
    day: d.toLocaleDateString('en-US', { weekday: 'long' }),
    date: d.toLocaleDateString('en-US', { day: 'numeric', month: 'long' }),
  }
}
async function fetchWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m,wind_direction_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,wind_speed_10m_max,wind_direction_10m_dominant,relative_humidity_2m_mean,apparent_temperature_max&timezone=auto&forecast_days=3&wind_speed_unit=kmh`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Weather fetch failed')
  return res.json()
}
function buildForecasts(data, locationLabel) {
  const cur = data.current
  const todayIcon = codeToIcon(cur.weather_code, cur.is_day === 1)
  const todayFmt = formatDate(new Date(cur.time))
  const list = [{
    day: todayFmt.day, date: todayFmt.date, city: locationLabel,
    iconKey: todayIcon.key, temp: Math.round(cur.temperature_2m).toString(),
    condition: todayIcon.label, humidity: Math.round(cur.relative_humidity_2m),
    wind: Math.round(cur.wind_speed_10m), windDir: degToCompass(cur.wind_direction_10m),
    feelsLike: Math.round(cur.apparent_temperature), featured: true,
  }]
  const d = data.daily
  for (let i = 1; i < Math.min(3, d.time.length); i++) {
    const ic = codeToIcon(d.weather_code[i], true)
    const fmt = formatDate(new Date(d.time[i]))
    list.push({
      day: fmt.day, date: fmt.date, city: locationLabel, iconKey: ic.key,
      temp: d.temperature_2m_max[i].toFixed(1), high: d.temperature_2m_max[i].toFixed(1),
      low: d.temperature_2m_min[i].toFixed(1), condition: ic.label,
      humidity: Math.round(d.relative_humidity_2m_mean?.[i] ?? 0),
      wind: Math.round(d.wind_speed_10m_max[i]), windDir: degToCompass(d.wind_direction_10m_dominant[i]),
      feelsLike: Math.round(d.apparent_temperature_max?.[i] ?? d.temperature_2m_max[i]),
    })
  }
  return list
}
const newsItems = [
  { title: 'Heatwave grips southern Europe as records tumble', description: 'Meteorologists warn of prolonged extreme temperatures across Spain, Italy, and Greece this week.', image: heatwaveImg },
  { title: 'Atlantic hurricane season intensifies earlier than expected', description: 'Forecasters track several developing systems as ocean temperatures hit historic highs.', image: 'https://images.unsplash.com/photo-1527482797697-8795b05a13fe?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Northern lights visible further south amid solar storms', description: 'A G4 geomagnetic storm could bring auroras to mid-latitude skies over the next several nights.', image: 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&w=1200&q=80' },
  { title: 'New AI models improve hyperlocal rainfall forecasts', description: 'Researchers unveil a model that predicts rainfall down to the city block with 90 minutes of lead time.', image: 'https://images.unsplash.com/photo-1428592953211-077101b2021b?auto=format&fit=crop&w=1200&q=80' },
]

/* ============ APP ============ */
export default function App() {
  const [active, setActive] = useState('Home')
  const [query, setQuery] = useState('')
  const [forecasts, setForecasts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  async function loadForCity(city) {
    setLoading(true); setError(null)
    try {
      const match = searchLocations(city, 1)[0]
      if (!match) throw new Error('No results found')
      setForecasts(buildForecasts(await fetchWeather(match.lat, match.lon), `${match.name}, Egypt`))
    } catch (e) { setError(e.message || 'Something went wrong') }
    finally { setLoading(false) }
  }
  async function loadForSuggestion(s) {
    setLoading(true); setError(null); setQuery(s.label)
    try { setForecasts(buildForecasts(await fetchWeather(s.lat, s.lon), s.label)) }
    catch (e) { setError(e.message || 'Something went wrong') }
    finally { setLoading(false) }
  }
  useEffect(() => { loadForCity('Cairo') }, [])
  function onSearch(e) { e.preventDefault(); const q = query.trim(); if (q) loadForCity(q) }

  return (
    <div style={{ minHeight: '100vh', background: '#1e202b', color: '#fff', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <Header active={active} setActive={setActive} />
      <div style={{ position: 'relative' }}>
        <SectionWrap show={active === 'Home'}>
          <HomeSection query={query} setQuery={setQuery} onSearch={onSearch}
            onSelectSuggestion={loadForSuggestion} forecasts={forecasts} loading={loading} error={error} />
        </SectionWrap>
        <SectionWrap show={active === 'News'}><NewsSection /></SectionWrap>
        <SectionWrap show={active === 'Contact'}><ContactSection /></SectionWrap>
      </div>
      <footer style={{ maxWidth: 1400, margin: '0 auto', padding: '1.5rem 3rem 2.5rem', textAlign: 'center', fontSize: '0.75rem', color: '#BFC1C8' }}>
        © 2026 Weather · All rights reserved
      </footer>
    </div>
  )
}

function Header({ active, setActive }) {
  return (
    <header style={{ maxWidth: 1400, margin: '0 auto', padding: '1.5rem 3rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={() => setActive('Home')}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'none', border: 'none', cursor: 'pointer', color: '#fff' }}>
          <Cloud size={44} color="#009AD8" strokeWidth={1.5} fill="rgba(0,154,216,0.15)" />
          <div style={{ textAlign: 'left' }}>
            <p style={{ fontSize: '1.125rem', fontWeight: 600, margin: 0 }}>Weather</p>
            <p style={{ fontSize: '0.6875rem', color: '#BFC1C8', margin: 0 }}>Live Egypt Forecast</p>
          </div>
        </button>
        <nav>
          <ul style={{ display: 'flex', gap: '0.75rem', listStyle: 'none', margin: 0, padding: 0 }}>
            {NAV_ITEMS.map(item => (
              <li key={item}>
                <button onClick={() => setActive(item)}
                  className={`nav-pill${item === active ? ' nav-pill-active' : ''}`}
                  style={{ borderRadius: 9999, padding: '0.625rem 1.5rem', fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit' }}>
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

function SectionWrap({ show, children }) {
  return (
    <div className={show ? 'section-visible' : 'section-hidden'} aria-hidden={!show}>
      {show && children}
    </div>
  )
}

/* ============ HOME ============ */
function HomeSection({ query, setQuery, onSearch, onSelectSuggestion, forecasts, loading, error }) {
  const [suggestions, setSuggestions] = useState([])
  const [showDropdown, setShowDropdown] = useState(false)
  const [highlight, setHighlight] = useState(-1)
  const [acLoading, setAcLoading] = useState(false)
  const [acQueried, setAcQueried] = useState(false)
  const wrapRef = useRef(null)
  const skipNext = useRef(false)

  useEffect(() => {
    if (skipNext.current) { skipNext.current = false; return }
    const q = query.trim()
    if (q.length < 2) { setSuggestions([]); setAcQueried(false); setShowDropdown(false); setAcLoading(false); return }
    setAcLoading(true)
    const t = setTimeout(() => {
      const list = searchLocations(q, 10)
      setSuggestions(list); setAcQueried(true); setShowDropdown(true)
      setHighlight(list.length ? 0 : -1); setAcLoading(false)
    }, 300)
    return () => clearTimeout(t)
  }, [query])

  useEffect(() => {
    const fn = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setShowDropdown(false) }
    document.addEventListener('mousedown', fn)
    return () => document.removeEventListener('mousedown', fn)
  }, [])

  function pick(s) { skipNext.current = true; setShowDropdown(false); setSuggestions([]); setHighlight(-1); onSelectSuggestion(s) }

  const ghost = showDropdown && suggestions[0] ? completionSuffix(query, suggestions[0]) : ''

  function onKeyDown(e) {
    if ((e.key === 'Tab' || e.key === 'ArrowRight') && ghost) { e.preventDefault(); setQuery(query + ghost); return }
    if (!showDropdown || !suggestions.length) { if (e.key === 'ArrowDown' && suggestions.length) { setShowDropdown(true); setHighlight(0); e.preventDefault() } return }
    if (e.key === 'ArrowDown') { e.preventDefault(); setHighlight(h => (h + 1) % suggestions.length) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setHighlight(h => (h - 1 + suggestions.length) % suggestions.length) }
    else if (e.key === 'Enter' && highlight >= 0) { e.preventDefault(); pick(suggestions[highlight]) }
    else if (e.key === 'Escape') setShowDropdown(false)
  }

  return (
    <>
      <section style={{ position: 'relative' }}>
        <div style={{ position: 'relative', height: 580, overflow: 'hidden' }}>
          <img src={skyline} alt="City skyline at dusk" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(30,32,43,0.4) 0%, rgba(30,32,43,0.1) 40%, #1e202b 100%)' }} />
        </div>

        <div style={{ position: 'absolute', top: 80, left: 0, right: 0 }}>
          <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 3rem' }}>
            <div ref={wrapRef} style={{ position: 'relative' }}>
              <form
                onSubmit={e => { if (showDropdown && highlight >= 0 && suggestions[highlight]) { e.preventDefault(); pick(suggestions[highlight]); return } setShowDropdown(false); onSearch(e) }}
                className="glass-search"
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: 9999, padding: '0.5rem 0.5rem 0.5rem 2rem' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, minWidth: 0 }}>
                  <Search size={20} color="#BFC1C8" style={{ flexShrink: 0 }} />
                  <div style={{ position: 'relative', flex: 1, minWidth: 0 }}>
                    {ghost && (
                      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', whiteSpace: 'pre', pointerEvents: 'none', fontSize: '1rem' }}>
                        <span style={{ visibility: 'hidden' }}>{query}</span>
                        <span style={{ color: 'rgba(191,193,200,0.7)' }}>{ghost}</span>
                      </div>
                    )}
                    <input type="text" value={query} onChange={e => setQuery(e.target.value)}
                      onFocus={() => { if (suggestions.length || acQueried) setShowDropdown(true) }}
                      onKeyDown={onKeyDown} placeholder="Search worldwide cities — Egypt prioritized..."
                      autoComplete="off" spellCheck={false}
                      style={{ width: '100%', background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: '1rem', padding: '0.75rem 0', fontFamily: 'inherit' }} />
                  </div>
                </div>
                <button type="submit" disabled={loading}
                  style={{ flexShrink: 0, borderRadius: 9999, background: '#009AD8', padding: '0.75rem 2rem', fontSize: '0.875rem', fontWeight: 600, color: '#fff', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', boxShadow: '0 10px 30px -10px #009AD8', transition: 'transform 0.2s', opacity: loading ? 0.6 : 1, display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'inherit' }}
                  onMouseEnter={e => !loading && (e.currentTarget.style.transform = 'scale(1.02)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}>
                  {loading ? <Loader2 size={16} className="animate-spin" /> : 'Find'}
                </button>
              </form>

              {showDropdown && query.trim().length >= 2 && (
                <ul role="listbox" className="glass-search"
                  style={{ position: 'absolute', left: 0, right: 0, top: 'calc(100% + 8px)', zIndex: 30, maxHeight: 320, overflowY: 'auto', borderRadius: 20, padding: '0.5rem', listStyle: 'none', margin: 0, fontSize: '0.875rem' }}>
                  {acLoading && !suggestions.length && (
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1rem', color: '#BFC1C8' }}>
                      <Loader2 size={16} className="animate-spin" /> Searching…
                    </li>
                  )}
                  {!acLoading && acQueried && !suggestions.length && (
                    <li style={{ padding: '0.75rem 1rem', color: '#BFC1C8' }}>No results found</li>
                  )}
                  {suggestions.map((s, i) => (
                    <li key={s.id} role="option" aria-selected={i === highlight}>
                      <button type="button" onMouseEnter={() => setHighlight(i)}
                        onMouseDown={e => { e.preventDefault(); pick(s) }}
                        style={{ display: 'flex', width: '100%', alignItems: 'center', gap: '0.75rem', borderRadius: 16, padding: '0.625rem 1rem', textAlign: 'left', border: 'none', cursor: 'pointer', fontFamily: 'inherit', background: i === highlight ? 'rgba(0,154,216,0.2)' : 'transparent', color: i === highlight ? '#fff' : '#BFC1C8', transition: 'background 0.15s' }}>
                        <Search size={16} color="#009AD8" style={{ flexShrink: 0 }} />
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0 }}>
                          <span style={{ color: '#fff', fontWeight: 500 }}>{s.name}</span>
                          {s.nameAr && (
                            <>
                              <span style={{ color: '#BFC1C8' }}>/</span>
                              <span dir="rtl" style={{ color: '#BFC1C8', fontSize: '0.8125rem' }}>{s.nameAr}</span>
                            </>
                          )}
                          <span style={{ color: '#BFC1C8', fontSize: '0.8125rem', marginLeft: '0.125rem' }}>— {s.country}</span>
                          {s.isEgypt && (
                            <span style={{ background: 'rgba(0,154,216,0.2)', color: '#009AD8', fontSize: '0.6875rem', padding: '1px 6px', borderRadius: 999, marginLeft: 4, flexShrink: 0 }}>EG</span>
                          )}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {error && (
              <p style={{ marginTop: '1rem', borderRadius: 16, background: 'rgba(239,68,68,0.15)', padding: '0.75rem 1rem', fontSize: '0.875rem', color: '#fca5a5', margin: '1rem 0 0' }}>{error}</p>
            )}
          </div>
        </div>

        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, transform: 'translateY(33%)' }}>
          <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 3rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
              {loading && !forecasts.length
                ? [0,1,2].map(i => <SkeletonCard key={i} />)
                : forecasts.map(f => <ForecastCard key={f.day+f.date} forecast={f} />)}
            </div>
          </div>
        </div>
      </section>
      <div style={{ height: 300 }} />
    </>
  )
}

function SkeletonCard() {
  return (
    <div className="glass-card animate-pulse" style={{ height: 340, borderRadius: 20, overflow: 'hidden' }}>
      <div style={{ height: 48, background: 'rgba(50,53,68,0.7)' }} />
      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {[80,128,160].map(w => <div key={w} style={{ height: 16, width: w, borderRadius: 8, background: 'rgba(255,255,255,0.1)' }} />)}
      </div>
    </div>
  )
}

function ForecastCard({ forecast }) {
  const { day, date, city, iconKey, temp, high, low, condition, humidity, wind, windDir, feelsLike, featured } = forecast
  const Icon = ICONS[iconKey]
  const tint = ICON_TINT[iconKey]
  return (
    <article className="glass-card"
      style={{ borderRadius: 20, overflow: 'hidden', transition: 'transform 0.3s', transform: featured ? 'scale(1.03)' : 'scale(1)', cursor: 'default' }}
      onMouseEnter={e => (e.currentTarget.style.transform = featured ? 'scale(1.03) translateY(-4px)' : 'translateY(-4px)')}
      onMouseLeave={e => (e.currentTarget.style.transform = featured ? 'scale(1.03)' : 'scale(1)')}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(50,53,68,0.7)', padding: '1rem 1.5rem' }}>
        <span style={{ fontSize: '0.875rem', fontWeight: 500, color: '#BFC1C8' }}>{day}</span>
        <span style={{ fontSize: '0.875rem', fontWeight: 500, color: '#BFC1C8' }}>{date}</span>
      </div>
      <div style={{ padding: '1.5rem 1.75rem 1.75rem' }}>
        <p style={{ fontSize: '1rem', fontWeight: 500, color: '#fff', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{city}</p>
        {featured ? (
          <div style={{ display: 'flex', alignItems: 'flex-start', marginTop: '1rem' }}>
            <span style={{ fontSize: 88, fontWeight: 800, lineHeight: 1, letterSpacing: '-2px', color: '#fff' }}>{temp}</span>
            <span style={{ fontSize: '1.875rem', fontWeight: 600, color: '#fff', marginLeft: 4, marginTop: 12 }}>°C</span>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginTop: '1.25rem' }}>
            <span style={{ fontSize: '2.25rem', fontWeight: 700, color: '#fff' }}>{high ?? temp}°C</span>
            <span style={{ fontSize: '1.125rem', fontWeight: 500, color: '#BFC1C8' }}>{low}°</span>
          </div>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1.5rem' }}>
          <Icon size={56} color={tint} strokeWidth={1.5} />
          <div>
            <p style={{ fontSize: '1rem', fontWeight: 500, color: '#fff', margin: 0 }}>{condition}</p>
            <p style={{ fontSize: '0.75rem', color: '#BFC1C8', margin: 0 }}>Feels like {feelsLike}°C</p>
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.25rem', marginTop: '1.5rem' }}>
          <Metric Icon={Umbrella} value={`${humidity}%`} />
          <Metric Icon={Wind} value={`${wind}km/h`} />
          <Metric Icon={Compass} value={windDir} />
          <Metric Icon={Thermometer} value={`${feelsLike}°`} />
        </div>
      </div>
    </article>
  )
}

function Metric({ Icon, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#BFC1C8' }}>
      <Icon size={16} color="#009AD8" strokeWidth={2} />
      <span>{value}</span>
    </div>
  )
}

/* ============ NEWS ============ */
function NewsSection() {
  return (
    <section style={{ maxWidth: 1400, margin: '0 auto', padding: '3rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 700, color: '#fff', margin: 0 }}>Weather News</h1>
        <p style={{ marginTop: '0.5rem', color: '#BFC1C8', margin: '0.5rem 0 0' }}>The latest stories from around the atmosphere.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
        {newsItems.map(n => (
          <article key={n.title} className="glass-card"
            style={{ borderRadius: 20, overflow: 'hidden', transition: 'transform 0.3s', cursor: 'default' }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-4px)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}>
            <div style={{ aspectRatio: '16/9', overflow: 'hidden' }}>
              <img src={n.image} alt={n.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#fff', margin: 0 }}>{n.title}</h3>
              <p style={{ fontSize: '0.875rem', color: '#BFC1C8', margin: 0 }}>{n.description}</p>
              <button style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid #009AD8', borderRadius: 9999, padding: '0.5rem 1.25rem', fontSize: '0.875rem', fontWeight: 500, color: '#fff', background: 'transparent', cursor: 'pointer', transition: 'background 0.2s', width: 'fit-content', fontFamily: 'inherit' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(0,154,216,0.15)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                Read More
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ============ CONTACT ============ */
function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  function validate() {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.subject.trim()) e.subject = 'Subject is required'
    if (!form.message.trim()) e.message = 'Message is required'
    else if (form.message.trim().length < 10) e.message = 'Must be at least 10 characters'
    setErrors(e)
    return !Object.keys(e).length
  }
  async function onSubmit(e) {
    e.preventDefault(); setSent(false)
    if (!validate()) return
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 700))
    setSubmitting(false); setSent(true)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  const F = { width: '100%', borderRadius: 16, border: '1px solid rgba(255,255,255,0.1)', background: '#262936', padding: '0.75rem 1rem', fontSize: '0.875rem', color: '#fff', outline: 'none', fontFamily: 'inherit', transition: 'border-color 0.2s, box-shadow 0.2s', boxSizing: 'border-box' }
  const focus = e => { e.target.style.borderColor = '#009AD8'; e.target.style.boxShadow = '0 0 0 3px rgba(0,154,216,0.2)' }
  const blur  = e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.boxShadow = 'none' }

  return (
    <section style={{ maxWidth: 768, margin: '0 auto', padding: '3rem' }}>
      <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 700, color: '#fff', margin: 0 }}>Get in touch</h1>
        <p style={{ marginTop: '0.5rem', color: '#BFC1C8', margin: '0.5rem 0 0' }}>Questions, partnerships, or feedback — drop us a line.</p>
      </div>
      <form onSubmit={onSubmit} noValidate className="glass-card" style={{ borderRadius: 20, padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
          <Field label="Name" error={errors.name}><input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Your name" style={F} onFocus={focus} onBlur={blur} /></Field>
          <Field label="Email" error={errors.email}><input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="you@example.com" style={F} onFocus={focus} onBlur={blur} /></Field>
        </div>
        <Field label="Subject" error={errors.subject}><input value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} placeholder="What's it about?" style={F} onFocus={focus} onBlur={blur} /></Field>
        <Field label="Message" error={errors.message}><textarea rows={5} value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Type your message..." style={{...F, resize: 'vertical'}} onFocus={focus} onBlur={blur} /></Field>
        <button type="submit" disabled={submitting}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', borderRadius: 9999, background: '#009AD8', padding: '0.75rem 1.75rem', fontSize: '0.875rem', fontWeight: 600, color: '#fff', border: 'none', cursor: submitting ? 'not-allowed' : 'pointer', boxShadow: '0 10px 30px -10px #009AD8', transition: 'transform 0.2s', opacity: submitting ? 0.6 : 1, fontFamily: 'inherit', width: 'fit-content' }}
          onMouseEnter={e => !submitting && (e.currentTarget.style.transform = 'scale(1.02)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}>
          {submitting ? <Loader2 size={16} className="animate-spin" /> : <Mail size={16} />}
          Send Message
        </button>
        {sent && <p style={{ borderRadius: 16, background: 'rgba(16,185,129,0.15)', padding: '0.75rem 1rem', fontSize: '0.875rem', color: '#6ee7b7', margin: 0 }}>Thanks! Your message has been sent.</p>}
      </form>
    </section>
  )
}

function Field({ label, error, children }) {
  return (
    <label style={{ display: 'block' }}>
      <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#BFC1C8', marginBottom: '0.375rem' }}>{label}</span>
      {children}
      {error && <span style={{ display: 'block', fontSize: '0.75rem', color: '#fca5a5', marginTop: '0.25rem' }}>{error}</span>}
    </label>
  )
}
