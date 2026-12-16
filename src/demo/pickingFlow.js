// The rules of the picking demo, kept apart from the UI so they can be tested.
// Everything here is made up: products, locations and the robot itself.

export const TOTES = ['A', 'B']

export const PICKS = [
  { location: 'A-12', item: 'Lemon hand soap', icon: 'bottle', need: { A: 2, B: 1 } },
  { location: 'C-04', item: 'Cotton towel', icon: 'towel', need: { A: 0, B: 2 } },
]

// Where the robot can stop, from left to right.
export const STOPS = ['Loading', PICKS[0].location, PICKS[1].location, 'Unloading']

export const initialState = {
  stage: 'load', // load | drive | pick | unload | done
  stop: 0,
  online: true,
  loaded: { A: false, B: false },
  scanned: false,
  counts: { A: 0, B: 0 },
  closed: { A: null, B: null }, // null | 'complete' | 'exception'
  choosingTote: false,
  exceptions: [],
}

export const currentPick = (state) => PICKS[state.stop - 1]

export const openTotes = (state) => {
  const pick = currentPick(state)
  return pick ? TOTES.filter((t) => pick.need[t] > 0 && !state.closed[t]) : []
}

const driveTo = (state, stop) => ({
  ...state,
  stage: 'drive',
  stop,
  scanned: false,
  choosingTote: false,
  counts: { A: 0, B: 0 },
  closed: { A: null, B: null },
})

// The last tote to close ends the pick, and the robot drives on by itself.
const closeTote = (state, tote, how) => {
  const next = { ...state, choosingTote: false, closed: { ...state.closed, [tote]: how } }
  return openTotes(next).length === 0 ? driveTo(next, state.stop + 1) : next
}

const raiseException = (state, tote) => {
  const pick = currentPick(state)
  const short = pick.need[tote] - state.counts[tote]
  const exceptions = [...state.exceptions, { tote, item: pick.item, short }]
  return closeTote({ ...state, exceptions }, tote, 'exception')
}

export function reducer(state, action) {
  if (action.type === 'restart') return initialState
  if (action.type === 'cut') return { ...state, online: false }
  if (action.type === 'reconnect') return { ...state, online: true }
  // Nothing can change while the screen has no connection.
  if (!state.online) return state

  const { stage } = state
  const { tote } = action

  switch (action.type) {
    case 'load': {
      if (stage !== 'load') return state
      const loaded = { ...state.loaded, [tote]: true }
      const next = { ...state, loaded }
      return TOTES.every((t) => loaded[t]) ? driveTo(next, 1) : next
    }
    case 'arrive':
      if (stage !== 'drive') return state
      return { ...state, stage: currentPick(state) ? 'pick' : 'unload' }
    case 'scan':
      return stage === 'pick' ? { ...state, scanned: true } : state
    case 'put': {
      const canPut =
        stage === 'pick' &&
        state.scanned &&
        openTotes(state).includes(tote) &&
        state.counts[tote] < currentPick(state).need[tote]
      if (!canPut) return state
      return { ...state, counts: { ...state.counts, [tote]: state.counts[tote] + 1 } }
    }
    case 'complete': {
      const isFull =
        stage === 'pick' &&
        openTotes(state).includes(tote) &&
        state.counts[tote] === currentPick(state).need[tote]
      return isFull ? closeTote(state, tote, 'complete') : state
    }
    case 'itemMissing': {
      if (stage !== 'pick') return state
      const short = shortTotes(state)
      if (short.length === 0) return state
      return short.length === 1 ? raiseException(state, short[0]) : { ...state, choosingTote: true }
    }
    case 'chooseTote':
      return state.choosingTote && shortTotes(state).includes(tote) ? raiseException(state, tote) : state
    case 'cancelChoice':
      return { ...state, choosingTote: false }
    case 'unload': {
      if (stage !== 'unload') return state
      const loaded = { ...state.loaded, [tote]: false }
      const next = { ...state, loaded }
      return TOTES.some((t) => loaded[t]) ? next : { ...next, stage: 'done' }
    }
    default:
      return state
  }
}

// Open totes that still need items. Only these can have an exception.
export const shortTotes = (state) =>
  openTotes(state).filter((t) => state.counts[t] < currentPick(state).need[t])
