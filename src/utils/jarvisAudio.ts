export function playStarkChime(mode: 'scan' | 'overdrive' | 'ack' = 'ack'): void {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const freqs = mode === 'overdrive' ? [330, 520, 780] : mode === 'scan' ? [440, 660, 880] : [520, 780];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = mode === 'overdrive' ? 'sawtooth' : 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.055);
      gain.gain.setValueAtTime(0.001, now + idx * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.04, now + idx * 0.055 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.055 + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.055);
      osc.stop(now + idx * 0.055 + 0.24);
    });

    setTimeout(() => {
      void ctx.close().catch(() => undefined);
    }, 600);
  } catch {
    // Audio playback optional; ignore blocked contexts cleanly
  }
}

export function speakJarvisBrief(text: string): boolean {
  try {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return false;
    }
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.rate = 1.04;
    utt.pitch = 0.92;
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find((v) => /en[-_]GB/i.test(v.lang)) || voices.find((v) => /^en/i.test(v.lang));
    if (preferred) {
      utt.voice = preferred;
    }
    window.speechSynthesis.speak(utt);
    return true;
  } catch {
    return false;
  }
}
