const duration = 2.2
const peakVolume = .35

let context: AudioContext | null = null
let current: { source: AudioBufferSourceNode; gain: GainNode } | null = null

export function stopCrowdRoar(): void {
  if (!context || !current) return
  const { source, gain } = current
  current = null
  try {
    const now = context.currentTime
    gain.gain.cancelScheduledValues(now)
    gain.gain.setTargetAtTime(0, now, .04)
    source.stop(now + .15)
  } catch {
    // The roar had already finished.
  }
}

/** Synthesises a short crowd cheer. It does nothing where Web Audio is unavailable. */
export function playCrowdRoar(): void {
  const Context = window.AudioContext
  if (!Context) return
  try {
    if (!(context instanceof Context)) context = new Context()
    if (context.state === 'suspended') context.resume().catch(() => {})
    stopCrowdRoar()

    const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate)
    const samples = buffer.getChannelData(0)
    for (let index = 0; index < samples.length; index++) {
      const time = index / context.sampleRate
      // An uneven wobble makes the noise sound like many voices instead of static.
      const wobble = .7 + .2 * Math.sin(time * 34) + .1 * Math.sin(time * 13)
      samples[index] = (Math.random() * 2 - 1) * wobble
    }

    const source = context.createBufferSource()
    source.buffer = buffer
    const voices = context.createBiquadFilter()
    voices.type = 'bandpass'
    voices.frequency.value = 700
    voices.Q.value = .8
    const softener = context.createBiquadFilter()
    softener.type = 'lowpass'
    softener.frequency.value = 1800

    const gain = context.createGain()
    const now = context.currentTime
    gain.gain.setValueAtTime(.0001, now)
    gain.gain.exponentialRampToValueAtTime(peakVolume, now + .35)
    gain.gain.exponentialRampToValueAtTime(.0001, now + duration)

    source.connect(voices).connect(softener).connect(gain).connect(context.destination)
    source.start(now)
    source.stop(now + duration)
    current = { source, gain }
  } catch {
    // The roar is decoration: selecting a team must work without it.
  }
}
