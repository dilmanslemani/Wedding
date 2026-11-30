/* Live countdown. Usage: WeddingCountdown.start(targetDate, onTick, onDone) */
window.WeddingCountdown = {
  start(target, onTick, onDone) {
    let timer;
    const run = () => {
      const diff = target - Date.now();
      if (diff <= 0) { onDone(); return; }
      const s = Math.floor(diff / 1000);
      onTick({ days: Math.floor(s / 86400), hours: Math.floor(s % 86400 / 3600), minutes: Math.floor(s % 3600 / 60), seconds: s % 60 });
      timer = setTimeout(run, 1000 - (Date.now() % 1000)); // stay aligned to the clock
    };
    run();
    return () => clearTimeout(timer);
  }
};
