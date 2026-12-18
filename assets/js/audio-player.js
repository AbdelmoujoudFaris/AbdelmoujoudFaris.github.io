(function () {
  "use strict";

  if (window.__afMusicPlayerReady) return;
  window.__afMusicPlayerReady = true;

  var root = document.getElementById("af-music-player");
  var launcher = document.getElementById("af-music-launcher");
  var panel = document.getElementById("af-music-panel");
  var collapseBtn = document.getElementById("af-music-collapse");
  var playBtn = document.getElementById("af-music-play");
  var muteBtn = document.getElementById("af-music-mute");
  var volumeInput = document.getElementById("af-music-volume");
  var volumeValue = document.getElementById("af-music-volume-value");
  var subtitle = root ? root.querySelector(".af-music-player__subtitle") : null;

  if (!root || !panel || !playBtn || !muteBtn || !volumeInput) return;

  var storage = {
    get: function (key) {
      try {
        return window.localStorage.getItem(key);
      } catch (error) {
        return null;
      }
    },
    set: function (key, value) {
      try {
        window.localStorage.setItem(key, value);
      } catch (error) {}
    }
  };

  var keys = {
    volume: "af-music-volume",
    muted: "af-music-muted",
    collapsed: "af-music-collapsed"
  };

  var storedVolumeValue = storage.get(keys.volume);
  var storedVolume = storedVolumeValue === null || storedVolumeValue === "" ? NaN : Number(storedVolumeValue);
  var volume = isFinite(storedVolume) && storedVolume >= 0 && storedVolume <= 100 ? Math.round(storedVolume) : 30;
  var muted = storage.get(keys.muted) === "true";
  var collapsed = storage.get(keys.collapsed) !== "false";

  var basePath = root.getAttribute("data-base-path") || "";
  var assetVersion = root.getAttribute("data-asset-version") || "";
  var assetQuery = assetVersion ? "?v=" + encodeURIComponent(assetVersion) : "";
  var trackNames = ["sound.mp3", "sound1.mp3", "sound2.mp3", "sound3.mp3"];
  var tracks = trackNames.map(function (name) {
    return basePath + "/assets/audio/" + name + assetQuery;
  });

  var failedTracks = {};
  var currentIndex = 0;
  var playIntent = false;
  var suppressPause = false;

  var audio = new Audio();
  audio.preload = "metadata";
  audio.loop = false;
  audio.volume = volume / 100;
  audio.muted = muted;
  audio.src = tracks[currentIndex];

  function setCollapsed(next) {
    collapsed = Boolean(next);
    root.classList.toggle("is-collapsed", collapsed);
    if (launcher) {
      launcher.hidden = !collapsed;
      launcher.setAttribute("aria-expanded", collapsed ? "false" : "true");
    }
    panel.hidden = collapsed;
    if (collapseBtn) {
      collapseBtn.setAttribute("aria-expanded", collapsed ? "false" : "true");
    }
    storage.set(keys.collapsed, collapsed ? "true" : "false");
  }

  function updateVolumeUI() {
    volumeInput.value = String(volume);
    volumeInput.style.setProperty("--af-volume-fill", volume + "%");
    if (volumeValue) volumeValue.textContent = volume + "%";
    var state = muted || volume === 0 ? "muted" : volume <= 50 ? "low" : "high";
    root.setAttribute("data-volume-state", state);
  }

  function updatePlayUI(isPlaying) {
    playBtn.setAttribute("aria-pressed", isPlaying ? "true" : "false");
    playBtn.setAttribute("aria-label", isPlaying ? "Pause background music" : "Play background music");
    playBtn.title = isPlaying ? "Pause" : "Play";
  }

  function updateMuteUI() {
    muteBtn.setAttribute("aria-pressed", muted ? "true" : "false");
    muteBtn.setAttribute("aria-label", muted ? "Unmute background music" : "Mute background music");
    muteBtn.title = muted ? "Unmute" : "Mute";
  }

  function loadTrack(index) {
    suppressPause = true;
    currentIndex = ((index % tracks.length) + tracks.length) % tracks.length;
    audio.src = tracks[currentIndex];
    window.setTimeout(function () {
      suppressPause = false;
    }, 0);
  }

  function findAvailable(start) {
    for (var step = 0; step < tracks.length; step += 1) {
      var index = (start + step) % tracks.length;
      if (!failedTracks[index]) return index;
    }
    return -1;
  }

  function playAudio() {
    if (playBtn.disabled) return;
    playIntent = true;
    var result = audio.play();
    if (result && typeof result.catch === "function") {
      result.catch(function () {
        playIntent = false;
        updatePlayUI(false);
      });
    }
  }

  function pauseAudio() {
    playIntent = false;
    audio.pause();
    updatePlayUI(false);
  }

  if (launcher) {
    launcher.addEventListener("click", function () {
      setCollapsed(false);
    });
  }

  if (collapseBtn) {
    collapseBtn.addEventListener("click", function () {
      setCollapsed(true);
    });
  }

  playBtn.addEventListener("click", function () {
    if (playBtn.disabled) return;
    if (audio.paused) {
      playAudio();
    } else {
      pauseAudio();
    }
  });

  muteBtn.addEventListener("click", function () {
    muted = !muted;
    audio.muted = muted;
    storage.set(keys.muted, muted ? "true" : "false");
    updateMuteUI();
    updateVolumeUI();
  });

  volumeInput.addEventListener("input", function () {
    var nextVolume = Number(volumeInput.value);
    if (!isFinite(nextVolume)) return;
    volume = Math.min(100, Math.max(0, Math.round(nextVolume)));
    audio.volume = volume / 100;
    if (volume > 0 && muted) {
      muted = false;
      audio.muted = false;
      storage.set(keys.muted, "false");
      updateMuteUI();
    }
    storage.set(keys.volume, String(volume));
    updateVolumeUI();
  });

  audio.addEventListener("play", function () {
    updatePlayUI(true);
  });

  audio.addEventListener("playing", function () {
    updatePlayUI(true);
  });

  audio.addEventListener("pause", function () {
    if (suppressPause || audio.ended) return;
    playIntent = false;
    updatePlayUI(false);
  });

  audio.addEventListener("ended", function () {
    var shouldResume = playIntent;
    var next = findAvailable(currentIndex + 1);
    if (next === -1) {
      playIntent = false;
      updatePlayUI(false);
      return;
    }
    loadTrack(next);
    if (shouldResume) playAudio();
  });

  audio.addEventListener("error", function () {
    failedTracks[currentIndex] = true;
    var next = findAvailable(currentIndex + 1);
    if (next !== -1) {
      loadTrack(next);
      if (playIntent) playAudio();
      return;
    }
    playIntent = false;
    playBtn.disabled = true;
    root.setAttribute("aria-disabled", "true");
    if (subtitle) subtitle.textContent = "Audio unavailable";
    updatePlayUI(false);
  });

  setCollapsed(collapsed);
  audio.muted = muted;
  audio.volume = volume / 100;
  updateVolumeUI();
  updateMuteUI();
  updatePlayUI(false);
})();
