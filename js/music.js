const Music = (function () {
  const START = Number(CONFIG.musicStart ?? 30);
  const END = Number(CONFIG.musicEnd ?? 192);   // 3:12 = 192 detik
  const a = new Audio(CONFIG.music);
  const btn = document.getElementById('musicBtn');

  a.preload = 'auto';
  a.volume = 0.6;

  btn.textContent = '♪';

  const ui = (on) => {
    btn.classList.toggle('on', on);
  };

  let initialized = false;

  function waitMetadata() {
    if (a.readyState >= 1) return Promise.resolve();

    return new Promise((resolve, reject) => {
      a.addEventListener('loadedmetadata', resolve, { once: true });
      a.addEventListener('error', reject, { once: true });
    });
  }

  async function setStartPosition() {
    await waitMetadata();

    if (!initialized) {
      const target = a.duration > START + 1 ? START : 0;

      if (Math.abs(a.currentTime - target) > 0.5) {
        a.currentTime = target;

        await new Promise((resolve) => {
          a.addEventListener('seeked', resolve, { once: true });
        });
      }

      initialized = true;
    }
  }

  async function play() {
    try {
      await setStartPosition();
      await a.play();
      ui(true);
    } catch (error) {
      ui(false);
      toast('Ketuk tombol musik untuk memutar');
    }
  }

  btn.addEventListener('click', () => {
    if (a.paused) {
      play();
    } else {
      a.pause();
      ui(false);
    }
  });

  // Saat mencapai batas akhir (END), kembali ke detik START dan lanjut memutar
  a.addEventListener('timeupdate', () => {
    if (!a.paused && END > START + 1 && a.currentTime >= END) {
      a.currentTime = a.duration > START + 1 ? START : 0;
    }
  });

  a.addEventListener('ended', async () => {
    try {
      a.currentTime = a.duration > START + 1 ? START : 0;
      await a.play();
      ui(true);
    } catch (error) {
      ui(false);
    }
  });

  a.addEventListener('error', () => {
    ui(false);
    toast('File musik tidak dapat diputar');
  });

  document.getElementById('openBtn')
    .addEventListener('click', play);

  return { play };
})();