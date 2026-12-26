var search = document.getElementById("searchInput");
var type = document.getElementById("typeFilter");
var sortBy = document.getElementById("sortBy");
var auto = document.getElementById("auto");
var honk = document.getElementById("honk");
var cards = document.querySelectorAll(".stay");
var audio, timer;

// cards
function show() {
  var text = search.value.toLowerCase().replace(/-/g, "").trim();
  var count = 0;
  for (var card of cards) {
    var match = card.dataset.words.replace(/-/g, "").includes(text) && (type.value == "all" || type.value == card.dataset.type);
    card.hidden = !match;
    if (match) count++;
    card.style.order = sortBy.value == "listed" ? 0 : -card.dataset[sortBy.value];
  }
  document.getElementById("resultCount").textContent = "Showing " + count + " of " + cards.length + " stays";
  document.getElementById("emptyState").hidden = count > 0;
}

// auto
function drive() {
  var max = document.documentElement.scrollHeight - innerHeight;
  var progress = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
  auto.style.left = "calc((100% - " + auto.offsetWidth + "px) * " + progress + ")";
}

// sound
function beep(delay) {
  var tone = audio.createOscillator();
  var volume = audio.createGain();
  tone.type = "square";
  tone.frequency.value = 420;
  volume.gain.value = 0.06;
  tone.connect(volume).connect(audio.destination);
  tone.start(audio.currentTime + delay);
  tone.stop(audio.currentTime + delay + 0.12);
}

auto.onclick = function () {
  if (!audio) audio = new AudioContext();
  audio.resume();
  beep(0);
  beep(0.18);
  honk.textContent = "Peep peep!";
  clearTimeout(timer);
  timer = setTimeout(function () { honk.textContent = ""; }, 1200);
};

document.getElementById("resetBtn").onclick = function () {
  search.value = "";
  type.value = "all";
  sortBy.value = "listed";
  show();
  search.focus();
};

search.oninput = show;
type.onchange = show;
sortBy.onchange = show;
window.onscroll = drive;
window.onresize = drive;
show();
drive();
