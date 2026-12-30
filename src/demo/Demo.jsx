import { useEffect, useReducer, useRef, useState } from 'react'
import Robot from './Robot'
import { PICKS, STOPS, TOTES, currentPick, initialState, openTotes, reducer, shortTotes } from './pickingFlow'
import './Demo.css'

const DRIVE_MS = 1800
const RETRY_SECONDS = 4

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const items = (n) => `${n} ${n === 1 ? 'item' : 'items'}`

// One short sentence: what the operator should do now.
function instruction(state) {
  const pick = currentPick(state)
  switch (state.stage) {
    case 'load':
      return 'Put both totes on the robot.'
    case 'drive':
      return `Driving to ${STOPS[state.stop]}.`
    case 'pick': {
      if (state.choosingTote) return 'Which tote is missing an item?'
      if (!state.scanned) return `Take the ${pick.item.toLowerCase()} from the shelf and scan it.`
      const short = shortTotes(state)
      if (short.length > 0) {
        return `Put ${short.map((t) => `${pick.need[t] - state.counts[t]} in tote ${t}`).join(' and ')}.`
      }
      return 'Mark the full tote complete.'
    }
    case 'unload':
      return 'Take the totes off the robot.'
    default:
      return 'All totes are unloaded.'
  }
}

function ItemDrawing({ icon }) {
  return (
    <svg className="demo__item" viewBox="0 0 80 80" aria-hidden="true">
      {icon === 'bottle' ? (
        <>
          <path d="M34 10h18v6H44v8h-8v-8h-2z" fill="#33464f" />
          <rect x="22" y="24" width="36" height="48" rx="8" fill="#f2c94c" />
          <rect x="22" y="40" width="36" height="18" fill="#fff" />
          <circle cx="40" cy="49" r="5" fill="#f2c94c" />
        </>
      ) : (
        <>
          <rect x="12" y="46" width="56" height="20" rx="8" fill="#5b8fb0" />
          <rect x="12" y="26" width="56" height="20" rx="8" fill="#86b3cf" />
          <rect x="50" y="26" width="6" height="40" fill="#fff" />
        </>
      )}
    </svg>
  )
}

function PickScreen({ state, dispatch, disabled }) {
  const pick = currentPick(state)
  const open = openTotes(state)

  if (state.choosingTote) {
    return (
      <div className="demo__choice">
        {shortTotes(state).map((t) => (
          <button key={t} type="button" className="demo__btn demo__btn--warn" disabled={disabled} onClick={() => dispatch({ type: 'chooseTote', tote: t })}>
            Tote {t}
          </button>
        ))}
        <button type="button" className="demo__btn" disabled={disabled} onClick={() => dispatch({ type: 'cancelChoice' })}>
          Cancel
        </button>
      </div>
    )
  }

  return (
    <div className="demo__pick">
      <div className="demo__product">
        <p className="demo__location">{pick.location}</p>
        <div className="demo__product-row">
          <ItemDrawing icon={pick.icon} />
          <p className="demo__product-name">{pick.item}</p>
        </div>
        <div className="demo__row">
          <button type="button" className="demo__btn demo__btn--main" disabled={disabled || state.scanned} onClick={() => dispatch({ type: 'scan' })}>
            {state.scanned ? 'Scanned ✓' : 'Scan item'}
          </button>
          <button type="button" className="demo__btn" disabled={disabled || shortTotes(state).length === 0} onClick={() => dispatch({ type: 'itemMissing' })}>
            Item missing
          </button>
        </div>
      </div>

      <ul className="demo__totes">
        {TOTES.map((t) => {
          const need = pick.need[t]
          const count = state.counts[t]
          const closed = state.closed[t]
          const isOpen = open.includes(t)
          const full = count === need
          const look = need === 0 ? 'unused' : closed ?? 'open'
          return (
            <li key={t} className={`demo__tote demo__tote--${look}`}>
              <span className="demo__tote-letter">{t}</span>
              <span className="demo__tote-count">
                {need === 0 ? 'Not in this pick' : closed === 'exception' ? `${need - count} short` : `${count} of ${need}`}
              </span>
              {isOpen && (
                <button
                  type="button"
                  className={`demo__btn ${state.scanned ? 'demo__btn--main' : ''}`}
                  disabled={disabled || !state.scanned}
                  onClick={() => dispatch({ type: full ? 'complete' : 'put', tote: t })}
                >
                  {full ? `Mark ${t} complete` : `Put 1 in ${t}`}
                </button>
              )}
              {closed && <span className="demo__tote-state">{closed === 'complete' ? 'Complete' : 'Exception'}</span>}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function ToteButtons({ state, dispatch, disabled }) {
  const loading = state.stage === 'load'
  return (
    <div className="demo__choice">
      {TOTES.map((t) => {
        const done = loading ? state.loaded[t] : !state.loaded[t]
        const exceptions = state.exceptions.filter((e) => e.tote === t)
        return (
          <div key={t} className="demo__handover">
            <button
              type="button"
              className="demo__btn demo__btn--main"
              disabled={disabled || done}
              onClick={() => dispatch({ type: loading ? 'load' : 'unload', tote: t })}
            >
              {done ? `Tote ${t} ${loading ? 'loaded' : 'unloaded'} ✓` : `${loading ? 'Load' : 'Unload'} tote ${t}`}
            </button>
            {!loading && exceptions.map((e) => (
              <p key={e.item} className="demo__exception">Check this one: {items(e.short)} short, {e.item.toLowerCase()}.</p>
            ))}
          </div>
        )
      })}
    </div>
  )
}

export default function Demo() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [retryIn, setRetryIn] = useState(RETRY_SECONDS)
  const headingRef = useRef(null)
  const touched = useRef(false)

  const { stage, stop, online } = state
  const moving = stage === 'drive'

  // The robot drives by itself. The screen only hears that it arrived when it is online.
  useEffect(() => {
    if (!moving || !online) return
    const timer = setTimeout(() => dispatch({ type: 'arrive' }), prefersReducedMotion() ? 600 : DRIVE_MS)
    return () => clearTimeout(timer)
  }, [moving, online])

  // Count down, then reconnect.
  useEffect(() => {
    if (online) return
    if (retryIn < 0) {
      dispatch({ type: 'reconnect' })
      return
    }
    const timer = setTimeout(() => setRetryIn((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [online, retryIn])

  // A used button often disappears. Keep keyboard users inside the screen.
  useEffect(() => {
    if (touched.current && document.activeElement === document.body) {
      headingRef.current?.focus({ preventScroll: true })
    }
  }, [state])

  const act = (action) => {
    touched.current = true
    dispatch(action)
  }

  const cutConnection = () => {
    setRetryIn(RETRY_SECONDS)
    act({ type: 'cut' })
  }

  const robotTotes = Object.fromEntries(
    TOTES.map((t) => [t, !state.loaded[t] ? 'empty' : state.exceptions.some((e) => e.tote === t) ? 'exception' : 'loaded'])
  )
  const stageName = { load: 'Loading', drive: 'Moving', pick: 'Picking', unload: 'Unloading', done: 'Done' }[stage]
  const shortTotal = state.exceptions.reduce((sum, e) => sum + e.short, 0)

  return (
    <section id="demo" className="demo">
      <div className="container">
        <h2 className="section-title">Pick an order with a robot</h2>
        <p className="demo__intro">
          This is a simulation I built with fictional data. You are the operator. Load the totes,
          pick two products, and unload. Then try it again with an item missing or the connection cut.
        </p>

        <div className="demo__floor">
          <div className="demo__track">
            <div className="demo__robot" style={{ '--stop': stop }}>
              <Robot totes={robotTotes} moving={moving} />
            </div>
          </div>
          <ol className="demo__stops">
            {STOPS.map((name, i) => (
              <li key={name} className={i === stop ? 'is-here' : ''} aria-current={i === stop ? 'step' : undefined}>{name}</li>
            ))}
          </ol>
        </div>

        <div className="demo__screen">
          <div className="demo__bar">
            <span className="demo__stage">{stageName}</span>
            {stage === 'pick' && <span>Pick {stop} of {PICKS.length}</span>}
            <span className={`demo__net ${online ? '' : 'demo__net--off'}`}>{online ? 'Connected' : 'Connecting'}</span>
          </div>

          <div className="demo__body">
            <h3 className="demo__instruction" ref={headingRef} tabIndex={-1} aria-live="polite">
              {instruction(state)}
            </h3>

            {stage === 'pick' && <PickScreen state={state} dispatch={act} disabled={!online} />}
            {(stage === 'load' || stage === 'unload') && <ToteButtons state={state} dispatch={act} disabled={!online} />}
            {stage === 'drive' && <p className="demo__note">The robot drives there by itself. Nobody pushes a cart.</p>}
            {stage === 'done' && (
              <div className="demo__done">
                <p className="demo__note">
                  {shortTotal === 0
                    ? 'Nothing is missing. The order is ready for the next team.'
                    : `${items(shortTotal)} short. The next team knows which tote to check, and why.`}
                </p>
                <button type="button" className="demo__btn demo__btn--main" disabled={!online} onClick={() => act({ type: 'restart' })}>
                  Start again
                </button>
              </div>
            )}
          </div>

          {!online && (
            <p className="demo__offline" role="status">
              <strong>Connecting</strong>
              <span aria-hidden="true">{retryIn > 0 ? `Trying again in ${retryIn} seconds.` : 'Trying now.'}</span>
              <span>Your picks are kept.</span>
            </p>
          )}
        </div>

        <div className="demo__footer">
          <button type="button" className="demo__cut" onClick={cutConnection} disabled={!online}>
            Cut the connection
          </button>
          <p>A made-up warehouse with made-up products, not a real customer&apos;s.</p>
        </div>
      </div>
    </section>
  )
}
