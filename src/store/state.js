export const state = {
  user: null,
  token: localStorage.getItem('access_token'),
  currentSong: null,
  queue: []
}

export function setState(key, value) {
  state[key] = value
}