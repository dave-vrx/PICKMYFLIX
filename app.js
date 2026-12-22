(() => {
  "use strict";

  const films = [
    ["The Irishman", 2019, 209, "Crime drama", ["acclaimed", "based", "comfort"], "A sprawling, slow-burn look at loyalty, regret, and a life spent in the mob."],
    ["Marriage Story", 2019, 137, "Drama · Romance", ["acclaimed", "romance"], "A tender, painfully honest story about love changing shape."],
    ["Roma", 2018, 135, "Drama", ["acclaimed", "based", "comfort"], "One family's everyday world, captured with extraordinary intimacy."],
    ["The Power of the Dog", 2021, 128, "Drama · Western", ["acclaimed", "thriller"], "A simmering Western where every silence says something."],
    ["Mank", 2020, 132, "Drama · Biography", ["acclaimed", "based"], "Hollywood in black and white, with a sharp-tongued screenwriter at the center."],
    ["All Quiet on the Western Front", 2022, 148, "War · Drama", ["acclaimed", "action"], "A young soldier meets the brutal reality behind the glory of war."],
    ["The Trial of the Chicago 7", 2020, 130, "Drama · History", ["acclaimed", "based"], "A courtroom clash fueled by politics, protest, and quick-fire arguments."],
    ["Ma Rainey's Black Bottom", 2020, 94, "Drama · Music", ["acclaimed", "based"], "A hot Chicago recording session crackles with music and friction."],
    ["Hustle", 2022, 117, "Drama · Sport", ["comfort", "based"], "An NBA scout bets his future on one overlooked player."],
    ["The Dig", 2021, 112, "Drama · History", ["acclaimed", "comfort", "based"], "A quiet, thoughtful excavation uncovers a remarkable piece of history."],
    ["Pain Hustlers", 2023, 122, "Drama · Crime", ["based", "thriller"], "A struggling sales rep gets swept into the high-stakes world of pharma."],
    ["The White Tiger", 2021, 125, "Drama · Crime", ["acclaimed", "based"], "A clever driver fights his way out of a system built to keep him down."],
    ["The Boy Who Harnessed the Wind", 2019, 113, "Drama", ["comfort", "based", "romance"], "A curious teenager builds a windmill to help save his village."],
    ["Dolemite Is My Name", 2019, 118, "Comedy · Biography", ["comedy", "based", "comfort"], "Rudy Ray Moore turns a big dream and a wild character into a sensation."],
    ["Eurovision Song Contest: The Story of Fire Saga", 2020, 123, "Comedy · Music", ["comedy", "romance"], "Two small-town singers bring huge energy to the world's biggest song contest."],
    ["Always Be My Maybe", 2019, 102, "Comedy · Romance", ["comedy", "romance"], "Old friends reconnect, with a few awkward turns and a lot of spark."],
    ["Set It Up", 2018, 105, "Comedy · Romance", ["comedy", "romance"], "Two overworked assistants play matchmaker and find a surprise of their own."],
    ["The Half of It", 2020, 104, "Drama · Romance", ["romance", "comfort"], "A shy student helps a jock write love notes to the girl they both like."],
    ["Do Revenge", 2022, 118, "Comedy · Mystery", ["comedy", "thriller"], "Two teens hatch a stylishly chaotic plan to get even."],
    ["Between Two Ferns: The Movie", 2019, 82, "Comedy", ["comedy"], "A disastrously awkward host hits the road to make a show and meet celebrities."],
    ["The Meyerowitz Stories", 2017, 112, "Comedy · Drama", ["comedy", "acclaimed", "comfort"], "Adult siblings return home and get tangled in their family's old rhythms."],
    ["Murder Mystery", 2019, 97, "Comedy · Mystery", ["comedy", "thriller"], "A vacationing couple become the prime suspects on a yacht full of secrets."],
    ["The Lovebirds", 2020, 87, "Comedy · Action", ["comedy", "action"], "A couple's night out becomes a city-wide scramble to clear their names."],
    ["To All the Boys I've Loved Before", 2018, 99, "Romance · Comedy", ["romance", "comfort"], "Secret letters escape the drawer and send a teen's love life spinning."],
    ["Purple Hearts", 2022, 122, "Romance · Drama", ["romance"], "Two very different people agree to a marriage of convenience and find more."],
    ["Love at First Sight", 2023, 91, "Romance · Drama", ["romance", "comfort"], "A missed flight puts two strangers on a path full of lucky coincidences."],
    ["Someone Great", 2019, 92, "Comedy · Romance", ["romance", "comedy"], "One last New York night turns into a funny, music-filled goodbye to a breakup."],
    ["Extraction", 2020, 116, "Action · Thriller", ["action", "thriller"], "A mercenary races through a city on a high-risk rescue mission."],
    ["Extraction 2", 2023, 122, "Action · Thriller", ["action", "thriller"], "A new rescue brings bigger stunts, tougher odds, and a very long getaway."],
    ["The Gray Man", 2022, 129, "Action · Thriller", ["action", "thriller"], "A fugitive CIA operative is hunted across the globe by a former colleague."],
    ["The Old Guard", 2020, 125, "Action · Fantasy", ["action", "thriller"], "An immortal team of warriors discovers someone knows their secret."],
    ["Triple Frontier", 2019, 125, "Action · Crime", ["action", "thriller"], "Former special-ops friends reunite for a dangerous heist in South America."],
    ["6 Underground", 2019, 128, "Action", ["action"], "A secret crew fakes its own deaths to take on the world's worst people."],
    ["The Harder They Fall", 2021, 139, "Western · Action", ["action", "acclaimed"], "A stylish Western outlaw crew reunites for a long-awaited showdown."],
    ["Kate", 2021, 106, "Action · Thriller", ["action", "thriller"], "A poisoned assassin has one night to find who set her up."],
    ["Lou", 2022, 107, "Action · Thriller", ["action", "thriller"], "A reclusive neighbor joins a mother on a stormy hunt for a missing child."],
    ["The Mother", 2023, 117, "Action · Thriller", ["action", "thriller"], "A lethal former operative comes out of hiding to protect her daughter."],
    ["Carry-On", 2024, 119, "Action · Thriller", ["action", "thriller"], "An airport security officer gets a dangerous holiday shift and a hard choice."],
    ["Bird Box", 2018, 124, "Thriller · Horror", ["thriller"], "A mother leads two children through a world where looking outside is deadly."],
    ["The Platform", 2019, 94, "Thriller · Sci-Fi", ["thriller", "mind"], "A strange vertical prison turns the food system into a brutal experiment."],
    ["His House", 2020, 93, "Horror · Drama", ["thriller", "mind"], "A couple rebuilding their lives discover something haunting their new home."],
    ["The Ritual", 2017, 94, "Horror · Adventure", ["thriller", "action"], "Friends take a wrong turn in the forest and find something ancient waiting."],
    ["Fear Street Part One: 1994", 2021, 107, "Horror · Mystery", ["thriller", "action"], "A teen crew digs into a deadly curse in a very 90s summer."],
    ["The Call", 2020, 112, "Thriller · Sci-Fi", ["thriller", "mind"], "A phone connects two women in the same house, twenty years apart."],
    ["Oxygen", 2021, 101, "Sci-Fi · Thriller", ["mind", "thriller"], "A woman wakes in a sealed cryo-unit with her oxygen running out."],
    ["The Killer", 2023, 118, "Thriller · Crime", ["thriller", "action"], "A meticulous assassin starts to unravel after one job goes off-script."],
    ["Reptile", 2023, 136, "Mystery · Crime", ["thriller", "mind"], "A detective follows a murder case into a maze of polished lies."],
    ["I Care a Lot", 2020, 118, "Comedy · Thriller", ["thriller", "comedy"], "A ruthless legal guardian picks the wrong wealthy woman to exploit."],
    ["The Guilty", 2021, 91, "Thriller · Crime", ["thriller", "mind"], "A 911 operator tries to piece together a crisis from one phone call."],
    ["The Weekend Away", 2022, 89, "Mystery · Thriller", ["thriller", "mind"], "A holiday in Croatia turns into a search for a missing friend."],
    ["Fractured", 2019, 100, "Thriller · Mystery", ["thriller", "mind"], "A father searches a hospital for his missing family and for the truth."],
    ["The Adam Project", 2022, 106, "Sci-Fi · Adventure", ["mind", "action", "family"], "A time-traveling pilot teams up with his younger self and his dad."],
    ["Okja", 2017, 121, "Adventure · Sci-Fi", ["mind", "acclaimed", "family"], "A girl crosses the world to save her enormous, gentle best friend."],
    ["Bright", 2017, 117, "Fantasy · Action", ["action", "mind"], "An LA cop and his orc partner protect a powerful artifact."],
    ["Spaceman", 2024, 107, "Sci-Fi · Drama", ["mind", "comfort"], "Alone on a mission, an astronaut gets an unexpected visitor and confidant."],
    ["The Midnight Sky", 2020, 118, "Sci-Fi · Drama", ["mind", "comfort"], "A lone scientist races to warn a crew returning to a changed Earth."],
    ["They Cloned Tyrone", 2023, 122, "Sci-Fi · Comedy", ["mind", "comedy"], "An unlikely trio uncovers a very weird conspiracy beneath their neighborhood."],
    ["I Am Mother", 2019, 113, "Sci-Fi · Thriller", ["mind", "thriller"], "A girl raised by a robot begins to question what happened outside."],
    ["Outside the Wire", 2021, 114, "Sci-Fi · Action", ["action", "mind"], "A drone pilot joins an android officer on a mission in a war zone."],
    ["Don't Look Up", 2021, 138, "Comedy · Sci-Fi", ["comedy", "mind"], "Two astronomers try to get the world's attention before a comet arrives."],
    ["Klaus", 2019, 96, "Animation · Family", ["family", "comfort", "acclaimed"], "A selfish postman and a reclusive toymaker spark a small-town legend."],
    ["Nimona", 2023, 101, "Animation · Fantasy", ["family", "mind", "acclaimed"], "A knight and a shapeshifting teen become an unexpectedly great team."],
    ["The Sea Beast", 2022, 115, "Animation · Adventure", ["family", "action"], "A young stowaway joins a legendary sea-monster hunter on his biggest voyage."],
    ["The Mitchells vs. the Machines", 2021, 114, "Animation · Comedy", ["family", "comedy"], "A family road trip gets hijacked by a robot uprising."],
    ["Leo", 2023, 102, "Animation · Comedy", ["family", "comedy"], "A classroom lizard has life advice to share and one year to share it."],
    ["Guillermo del Toro's Pinocchio", 2022, 117, "Animation · Fantasy", ["family", "comfort", "acclaimed"], "A wooden boy and his father find their way through an enchanted world."],
    ["Wendell & Wild", 2022, 106, "Animation · Fantasy", ["family", "thriller"], "Two mischievous demons enlist a teen to bring them to the land of the living."],
    ["Over the Moon", 2020, 100, "Animation · Family", ["family", "romance"], "A clever girl builds a rocket to meet a legendary moon goddess."],
    ["The Willoughbys", 2020, 90, "Animation · Comedy", ["family", "comedy"], "Four inventive siblings set off to find a family that fits them better."],
    ["My Father's Dragon", 2022, 99, "Animation · Adventure", ["family", "comfort"], "A boy sails to a wild island to rescue a young dragon."],
    ["The Ballad of Buster Scruggs", 2018, 133, "Western · Comedy", ["acclaimed", "comedy"], "Six offbeat frontier tales mix dark humor with the wide-open West."],
    ["Glass Onion: A Knives Out Mystery", 2022, 139, "Mystery · Comedy", ["thriller", "comedy"], "A detective joins a billionaire's island gathering where the games get real."],
    ["The King", 2019, 140, "Drama · History", ["acclaimed", "action"], "A reluctant prince takes the crown and faces the choices of a young king."],
    ["Enola Holmes", 2020, 123, "Adventure · Mystery", ["family", "thriller"], "Sherlock's sharp younger sister sets out to solve a mystery of her own."],
    ["Enola Holmes 2", 2022, 129, "Adventure · Mystery", ["family", "thriller"], "Enola opens her own detective agency and lands a case that won't stay small."],
    ["The Wonderful Story of Henry Sugar", 2023, 39, "Adventure · Comedy", ["comfort", "comedy", "acclaimed"], "A very dapper gambler learns a trick that changes the odds."],
    ["The Social Dilemma", 2020, 94, "Documentary", ["based", "mind"], "Tech insiders unpack the attention economy in this thought-provoking doc."],
    ["American Factory", 2019, 110, "Documentary", ["based", "acclaimed"], "A new factory brings hope and friction to an Ohio town."],
    ["The Deepest Breath", 2023, 108, "Documentary · Sport", ["based", "thriller"], "A champion freediver and a safety diver share a high-stakes ocean story."],
    ["Miss Americana", 2020, 85, "Documentary · Music", ["based", "comfort"], "A candid look at the work, pressure, and voice behind a pop superstar."],
    ["The Greatest Night in Pop", 2024, 97, "Documentary · Music", ["based", "comfort"], "Music legends gather for one unforgettable night in a recording studio."],
    ["The Swimmers", 2022, 134, "Drama · Sport", ["based", "romance"], "Two sisters' journey from Syria leads toward an Olympic dream."],
    ["Society of the Snow", 2023, 145, "Drama · Survival", ["based", "action", "acclaimed"], "A rugby team's plane crash becomes an extraordinary story of survival."],
    ["The Good Nurse", 2022, 123, "Crime · Drama", ["based", "thriller"], "A nurse starts to suspect a trusted colleague after a string of deaths."],
    ["Our Souls at Night", 2017, 103, "Drama · Romance", ["romance", "comfort"], "Two neighbors find companionship and a new kind of courage in later life."],
    ["The Fundamentals of Caring", 2016, 97, "Comedy · Drama", ["comedy", "comfort"], "A caregiver and his client take a road trip that opens both their worlds."],
    ["The Polka King", 2017, 95, "Comedy · Biography", ["comedy", "based"], "A small-time bandleader pitches a bigger dream with questionable math."],
    ["The Incredible Jessica James", 2017, 85, "Comedy · Romance", ["comedy", "romance"], "A playwright gets back on her feet with help from a new friend."],
    ["The Perfect Date", 2019, 89, "Comedy · Romance", ["comedy", "romance"], "A teen builds an app for custom dates and discovers a real connection."],
    ["The Kissing Booth", 2018, 105, "Comedy · Romance", ["comedy", "romance"], "One kiss at a school fundraiser sets off a messy best-friend dilemma."],
    ["The Last Letter from Your Lover", 2021, 110, "Romance · Drama", ["romance", "comfort"], "A journalist uncovers a decades-old love story told through secret letters."],
    ["Lady Chatterley's Lover", 2022, 126, "Romance · Drama", ["romance"], "A country estate's lady begins a passionate affair that changes her life."],
    ["The Princess Switch", 2018, 101, "Comedy · Romance", ["romance", "comfort"], "A baker and a duchess swap places just before the holidays."],
    ["The Noel Diary", 2022, 99, "Romance · Drama", ["romance", "comfort"], "A novelist's holiday homecoming brings a mysterious diary and a new connection."],
    ["Irish Wish", 2024, 93, "Comedy · Romance", ["romance", "comedy"], "A wish drops a bridesmaid into the wedding she thought she wanted."],
    ["Falling for Christmas", 2022, 95, "Comedy · Romance", ["romance", "comfort"], "A spoiled heiress loses her memory and finds a cozy new start."],
    ["The Christmas Chronicles", 2018, 104, "Family · Adventure", ["family", "comfort", "comedy"], "Two siblings sneak aboard Santa's sleigh and save Christmas together."],
    ["The Christmas Chronicles 2", 2020, 112, "Family · Adventure", ["family", "comfort", "comedy"], "A return to the North Pole brings a new adventure for the Christmas crew."],
    ["The Platform 2", 2024, 100, "Sci-Fi · Thriller", ["thriller", "mind"], "A new arrival faces a brutal rulebook in the vertical prison."],
    ["The Electric State", 2025, 128, "Sci-Fi · Adventure", ["action", "mind", "family"], "A teen travels across a strange America with a robot and a smuggler."]
  ];

  const library = films.map(([title, year, runtime, genre, moods, tagline], index) => ({
    id: `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}-${year}`,
    title, year, runtime, genre, moods, tagline, hue: (index * 47 + 12) % 360
  }));

  const moodOptions = [
    { id: "all", name: "Surprise me", icon: "✳", color: "#e7b86e" },
    { id: "action", name: "High stakes", icon: "↗", color: "#ff6a6c" },
    { id: "comedy", name: "Big laughs", icon: "☻", color: "#f6ca75" },
    { id: "romance", name: "Love & feels", icon: "♥", color: "#ed8297" },
    { id: "thriller", name: "Edge of your seat", icon: "⌖", color: "#c097e9" },
    { id: "mind", name: "Mind bend", icon: "✦", color: "#81c8dd" },
    { id: "family", name: "Family night", icon: "✿", color: "#a9d597" },
    { id: "acclaimed", name: "Award-worthy", icon: "✧", color: "#e7b86e" },
    { id: "based", name: "True-story picks", icon: "◉", color: "#e49d67" },
    { id: "comfort", name: "Cozy comfort", icon: "☾", color: "#92a4dd" }
  ];

  const colors = ["#641d2a", "#342131", "#1d3441", "#4a3420", "#28243d", "#304033", "#512736", "#263d3b"];
  const storageKeys = { history: "pickmyflix-history-v1", seen: "pickmyflix-seen-v1", saved: "pickmyflix-saved-v1" };
  const $ = (id) => document.getElementById(id);
  const els = {
    moodGrid: $("moodGrid"), filmCount: $("filmCount"), runtime: $("runtimeSelect"), avoidRepeats: $("avoidRepeats"),
    spin: $("spinButton"), wheelSegments: $("wheelSegments"), wheelToast: $("wheelToast"), wheelPanel: $("wheelPanel"),
    resultPanel: $("resultPanel"), resultEmpty: $("resultEmpty"), movieResult: $("movieResult"), resultPoster: $("resultPoster"), resultYear: $("resultYear"),
    resultRuntime: $("resultRuntime"), resultGenre: $("resultGenre"), resultTitle: $("resultTitle"), resultTagline: $("resultTagline"),
    resultTags: $("resultTags"), watchLink: $("watchLink"), save: $("saveButton"), again: $("againButton"),
    historyList: $("historyList"), savedList: $("savedList"), savedCount: $("savedCount"), clearHistory: $("clearHistory"),
    soundToggle: $("soundToggle"), soundLabel: $("soundLabel"), hint: $("pickerHint"), toast: $("toast"), confetti: $("confettiCanvas")
  };

  let activeMood = "all";
  let currentMovie = null;
  let rotation = 0;
  let spinning = false;
  let soundEnabled = false;
  let audioContext = null;
  let toastTimer = null;
  let currentOptions = [];
  let history = readStore(storageKeys.history, []);
  let seen = readStore(storageKeys.seen, []);
  let saved = readStore(storageKeys.saved, []);
  const posterCache = new Map();

  function readStore(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return Array.isArray(value) ? value : fallback;
    } catch (_) { return fallback; }
  }
  function writeStore(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) { /* Storage can be unavailable in private contexts. */ }
  }
  function randomItem(array) { return array[Math.floor(Math.random() * array.length)]; }
  function safeId(id) { return library.find((movie) => movie.id === id); }
  function getPool() {
    return library.filter((movie) => (activeMood === "all" || movie.moods.includes(activeMood)) &&
      (els.runtime.value === "any" || movie.runtime <= Number(els.runtime.value)));
  }
  function formatRuntime(minutes) {
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins ? `${hours}h ${mins}m` : `${hours}h`;
  }

  function buildMoodButtons() {
    els.moodGrid.replaceChildren();
    moodOptions.forEach((mood) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "mood-chip";
      button.setAttribute("aria-pressed", String(mood.id === activeMood));
      button.dataset.mood = mood.id;
      button.style.setProperty("--mood-color", mood.color);
      const icon = document.createElement("span");
      icon.className = "mood-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = mood.icon;
      const label = document.createElement("span");
      label.className = "mood-name";
      label.textContent = mood.name;
      button.append(icon, label);
      button.addEventListener("click", () => {
        activeMood = mood.id;
        [...els.moodGrid.querySelectorAll(".mood-chip")].forEach((chip) => chip.setAttribute("aria-pressed", String(chip === button)));
        updatePoolCount();
        clearCurrentResult();
      });
      els.moodGrid.append(button);
    });
  }

  function updatePoolCount() {
    const count = getPool().length;
    els.filmCount.textContent = `${count} ${count === 1 ? "film" : "films"}`;
    els.spin.disabled = count === 0 || spinning;
    if (!count) els.hint.textContent = "No films fit that runtime. Try a longer pick.";
    else els.hint.textContent = "No more endless scrolling. Promise.";
  }

  function setBusyControls(busy) {
    els.moodGrid.querySelectorAll(".mood-chip").forEach((button) => { button.disabled = busy; });
    els.runtime.disabled = busy;
    els.avoidRepeats.disabled = busy;
    els.again.disabled = busy;
  }

  function clearCurrentResult() {
    currentMovie = null;
    els.movieResult.hidden = true;
    els.resultEmpty.hidden = false;
    els.resultPoster.removeAttribute("src");
    els.save.classList.remove("is-saved");
    els.save.setAttribute("aria-label", "Save movie to watchlist");
  }

  function sampleWheel(pool, winner) {
    const options = pool.filter((movie) => movie.id !== winner.id);
    const sampled = [];
    while (options.length && sampled.length < 7) {
      const index = Math.floor(Math.random() * options.length);
      sampled.push(options.splice(index, 1)[0]);
    }
    sampled.push(winner);
    for (let index = sampled.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [sampled[index], sampled[other]] = [sampled[other], sampled[index]];
    }
    return sampled;
  }

  function pointAt(angle, radius) {
    const radians = angle * Math.PI / 180;
    return { x: 210 + Math.cos(radians) * radius, y: 210 + Math.sin(radians) * radius };
  }

  function drawWheel(options) {
    currentOptions = options;
    els.wheelSegments.replaceChildren();
    const total = options.length;
    const slice = 360 / total;
    options.forEach((movie, index) => {
      const start = -90 + slice * index;
      const end = start + slice;
      const a = pointAt(start, 190);
      const b = pointAt(end, 190);
      const mid = start + slice / 2;
      const labelPoint = pointAt(mid, total <= 5 ? 126 : 132);
      const large = slice > 180 ? 1 : 0;
      const sector = document.createElementNS("http://www.w3.org/2000/svg", "path");
      sector.setAttribute("d", total === 1
        ? "M210 20 A190 190 0 1 1 209.99 20 A190 190 0 1 1 210 20 Z"
        : `M210 210 L${a.x.toFixed(2)} ${a.y.toFixed(2)} A190 190 0 ${large} 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)} Z`);
      sector.setAttribute("fill", colors[(index + Math.floor(movie.hue / 47)) % colors.length]);
      sector.setAttribute("stroke", "#100e12");
      sector.setAttribute("stroke-width", "2");
      els.wheelSegments.append(sector);

      const marker = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      const markerPoint = pointAt(mid, 178);
      marker.setAttribute("cx", markerPoint.x.toFixed(2)); marker.setAttribute("cy", markerPoint.y.toFixed(2));
      marker.setAttribute("r", "2.1"); marker.setAttribute("fill", "#e7b86e"); marker.setAttribute("opacity", ".8");
      els.wheelSegments.append(marker);

      let labelRotation = (mid + 90) % 360;
      if (labelRotation > 90 && labelRotation < 270) labelRotation = (labelRotation + 180) % 360;
      const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
      label.setAttribute("x", labelPoint.x.toFixed(2)); label.setAttribute("y", labelPoint.y.toFixed(2));
      label.setAttribute("fill", "#f8f1e8"); label.setAttribute("text-anchor", "middle"); label.setAttribute("dominant-baseline", "middle");
      label.setAttribute("font-family", "DM Sans, Segoe UI, sans-serif"); label.setAttribute("font-size", total >= 7 ? "9.5" : "11");
      label.setAttribute("font-weight", "700"); label.setAttribute("letter-spacing", ".15");
      label.setAttribute("transform", `rotate(${labelRotation.toFixed(2)} ${labelPoint.x.toFixed(2)} ${labelPoint.y.toFixed(2)})`);
      const shortTitle = movie.title.length > 18 ? `${movie.title.slice(0, 17).trim()}…` : movie.title;
      label.textContent = shortTitle;
      els.wheelSegments.append(label);
    });
    els.wheelSegments.style.transition = "none";
    els.wheelSegments.style.transform = `rotate(${rotation}deg)`;
    requestAnimationFrame(() => { els.wheelSegments.style.transition = "transform 4.6s cubic-bezier(.12,.73,.12,1)"; });
  }

  function spin() {
    if (spinning) return;
    let pool = getPool();
    if (!pool.length) { showToast("No films match that runtime. Try another setting."); return; }
    let candidates = pool;
    if (els.avoidRepeats.getAttribute("aria-checked") === "true") {
      candidates = pool.filter((movie) => !seen.includes(movie.id));
      if (!candidates.length) {
        seen = [];
        writeStore(storageKeys.seen, seen);
        candidates = pool;
        showToast("Fresh round! You've spun through every pick in this vibe.");
      }
    }
    const winner = randomItem(candidates);
    const options = sampleWheel(candidates, winner);
    drawWheel(options);
    const winnerIndex = options.findIndex((movie) => movie.id === winner.id);
    const slice = 360 / options.length;
    const winnerCenter = -90 + (winnerIndex + .5) * slice;
    const desired = (270 - winnerCenter + 360) % 360;
    const currentMod = ((rotation % 360) + 360) % 360;
    const delta = (desired - currentMod + 360) % 360;
    rotation += 5 * 360 + delta;
    spinning = true;
    setBusyControls(true);
    els.spin.disabled = true;
    els.spin.querySelector(".button-copy strong").textContent = "Spinning…";
    els.wheelSegments.style.transition = "transform 4.6s cubic-bezier(.12,.73,.12,1)";
    requestAnimationFrame(() => { els.wheelSegments.style.transform = `rotate(${rotation}deg)`; });
    playSound("spin");
    const wait = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 250 : 4700;
    window.setTimeout(() => {
      spinning = false;
      setBusyControls(false);
      els.spin.querySelector(".button-copy strong").textContent = "Spin the wheel";
      showMovie(winner);
      history.unshift(winner.id);
      history = history.slice(0, 8);
      seen.push(winner.id);
      writeStore(storageKeys.history, history);
      writeStore(storageKeys.seen, seen);
      renderHistory();
      renderSaved();
      updatePoolCount();
      playSound("land");
      els.wheelToast.classList.remove("show");
      void els.wheelToast.offsetWidth;
      els.wheelToast.classList.add("show");
      burstConfetti();
    }, wait);
  }

  function fallbackPoster(movie) {
    const hue = movie.hue;
    const safeTitle = movie.title.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/'/g, "&apos;").replace(/\"/g, "&quot;");
    const genre = movie.genre.split(" · ")[0].toUpperCase();
    const split = safeTitle.length > 24 ? `${safeTitle.slice(0, 22)}…` : safeTitle;
    const lines = split.match(/.{1,17}(?:\s|$)|.{1,17}/g)?.slice(0, 3) || [split];
    const text = lines.map((line, index) => `<text x="24" y="${263 + index * 37}" fill="#fff7ef" font-family="Arial,sans-serif" font-size="${lines.length > 2 ? 28 : 32}" font-weight="700" letter-spacing="-1.4">${line.trim()}</text>`).join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="750" viewBox="0 0 500 750"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="hsl(${hue},46%,32%)"/><stop offset="1" stop-color="#0d0b10"/></linearGradient><radialGradient id="r"><stop stop-color="hsl(${(hue + 35) % 360},68%,52%)" stop-opacity=".72"/><stop offset="1" stop-color="hsl(${hue},40%,18%)" stop-opacity="0"/></radialGradient></defs><rect width="500" height="750" fill="url(#g)"/><circle cx="365" cy="190" r="260" fill="url(#r)"/><path d="M-40 490 290 170l255 220-245 300Z" fill="none" stroke="#ffffff" stroke-opacity=".12" stroke-width="2"/><path d="M0 572 318 254m-176 496 330-330" stroke="#e7b86e" stroke-opacity=".28" stroke-width="2"/><circle cx="364" cy="194" r="86" fill="none" stroke="#fff7ef" stroke-opacity=".19"/><circle cx="364" cy="194" r="66" fill="none" stroke="#e7b86e" stroke-opacity=".32" stroke-dasharray="2 10"/><text x="24" y="57" fill="#f3c986" font-family="Arial,sans-serif" font-size="14" font-weight="700" letter-spacing="3">PICKMYFLIX  /  TONIGHT'S PICK</text><path d="M24 79h78" stroke="#ed2939" stroke-width="4"/>${text}<text x="25" y="704" fill="#f0d5aa" font-family="Arial,sans-serif" font-size="13" font-weight="600" letter-spacing="3">${genre}  ·  ${movie.year}</text><text x="456" y="704" text-anchor="end" fill="#ffffff" fill-opacity=".6" font-family="Arial,sans-serif" font-size="13">PMF</text><rect x="12" y="12" width="476" height="726" rx="4" fill="none" stroke="#ffffff" stroke-opacity=".2"/></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function setPoster(movie) {
    els.resultPoster.alt = `${movie.title} poster artwork`;
    els.resultPoster.src = fallbackPoster(movie);
    if (posterCache.has(movie.id)) {
      const cached = posterCache.get(movie.id);
      if (cached && currentMovie?.id === movie.id) els.resultPoster.src = cached;
      return;
    }
    const title = `${movie.title} film`;
    const endpoint = `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&piprop=thumbnail&pithumbsize=800&titles=${encodeURIComponent(title)}&origin=*`;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 6500);
    fetch(endpoint, { signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => {
        const pages = data?.query?.pages;
        const page = pages && Object.values(pages)[0];
        const source = page?.thumbnail?.source;
        posterCache.set(movie.id, source || null);
        if (source && currentMovie?.id === movie.id) els.resultPoster.src = source;
      })
      .catch(() => posterCache.set(movie.id, null))
      .finally(() => window.clearTimeout(timeout));
  }

  function showMovie(movie) {
    currentMovie = movie;
    els.resultEmpty.hidden = true;
    els.movieResult.hidden = false;
    els.movieResult.classList.remove("entering");
    void els.movieResult.offsetWidth;
    els.movieResult.classList.add("entering");
    els.resultYear.textContent = movie.year;
    els.resultRuntime.textContent = formatRuntime(movie.runtime);
    els.resultGenre.textContent = movie.genre.split(" · ")[0];
    els.resultTitle.textContent = movie.title;
    els.resultTagline.textContent = movie.tagline;
    els.resultTags.replaceChildren();
    movie.genre.split(" · ").forEach((genre) => {
      const tag = document.createElement("span");
      tag.className = "result-tag";
      tag.textContent = genre;
      els.resultTags.append(tag);
    });
    els.watchLink.href = `https://www.netflix.com/search?q=${encodeURIComponent(movie.title)}`;
    els.save.classList.toggle("is-saved", saved.includes(movie.id));
    els.save.setAttribute("aria-label", saved.includes(movie.id) ? "Remove movie from watchlist" : "Save movie to watchlist");
    setPoster(movie);
  }

  function renderHistory() {
    els.historyList.replaceChildren();
    const items = history.map(safeId).filter(Boolean).slice(0, 4);
    if (!items.length) {
      const empty = document.createElement("div");
      empty.className = "history-empty";
      empty.innerHTML = "<span aria-hidden=\"true\">◷</span> Your picks will show up here.";
      els.historyList.append(empty);
      return;
    }
    items.forEach((movie) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "history-card";
      card.setAttribute("aria-label", `Show ${movie.title}`);
      const thumb = document.createElement("span");
      thumb.className = "history-thumb";
      const img = document.createElement("img");
      img.alt = "";
      img.src = fallbackPoster(movie);
      const copy = document.createElement("span");
      copy.className = "history-card-copy";
      const name = document.createElement("strong"); name.textContent = movie.title;
      const year = document.createElement("small"); year.textContent = `${movie.year} · ${movie.genre.split(" · ")[0]}`;
      thumb.append(img); copy.append(name, year); card.append(thumb, copy);
      card.addEventListener("click", () => {
        showMovie(movie);
        els.resultPanel?.scrollIntoView?.({ behavior: "smooth", block: "nearest" });
      });
      els.historyList.append(card);
    });
  }

  function renderSaved() {
    els.savedList.replaceChildren();
    const items = saved.map(safeId).filter(Boolean);
    els.savedCount.textContent = String(items.length);
    if (!items.length) {
      const empty = document.createElement("div");
      empty.className = "saved-empty";
      empty.innerHTML = "<span aria-hidden=\"true\">☆</span> Save a pick and it will wait here.";
      els.savedList.append(empty);
      return;
    }
    items.forEach((movie) => {
      const row = document.createElement("div"); row.className = "saved-row";
      const title = document.createElement("span"); title.className = "saved-row-title"; title.textContent = movie.title;
      const year = document.createElement("span"); year.className = "saved-row-year"; year.textContent = String(movie.year);
      const spacer = document.createElement("span"); spacer.className = "saved-row-spacer";
      const link = document.createElement("a"); link.className = "saved-row-link"; link.textContent = "Find ↗";
      link.href = `https://www.netflix.com/search?q=${encodeURIComponent(movie.title)}`; link.target = "_blank"; link.rel = "noopener noreferrer"; link.setAttribute("aria-label", `Search Netflix for ${movie.title}`);
      const remove = document.createElement("button"); remove.className = "saved-remove"; remove.type = "button"; remove.textContent = "×"; remove.setAttribute("aria-label", `Remove ${movie.title} from watchlist`);
      remove.addEventListener("click", () => {
        saved = saved.filter((id) => id !== movie.id); writeStore(storageKeys.saved, saved); renderSaved();
        if (currentMovie?.id === movie.id) {
          els.save.classList.remove("is-saved"); els.save.setAttribute("aria-label", "Save movie to watchlist");
        }
      });
      row.append(title, year, spacer, link, remove); els.savedList.append(row);
    });
  }

  function toggleSave() {
    if (!currentMovie) return;
    if (saved.includes(currentMovie.id)) {
      saved = saved.filter((id) => id !== currentMovie.id);
      showToast("Removed from your watchlist.");
    } else {
      saved.unshift(currentMovie.id);
      saved = [...new Set(saved)].slice(0, 30);
      showToast("Saved for later. Great choice.");
    }
    writeStore(storageKeys.saved, saved);
    renderSaved();
    els.save.classList.toggle("is-saved", saved.includes(currentMovie.id));
    els.save.setAttribute("aria-label", saved.includes(currentMovie.id) ? "Remove movie from watchlist" : "Save movie to watchlist");
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => els.toast.classList.remove("show"), 2500);
  }

  function playSound(kind) {
    if (!soundEnabled) return;
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      if (audioContext.state === "suspended") audioContext.resume();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = "sine";
      const now = audioContext.currentTime;
      oscillator.frequency.setValueAtTime(kind === "spin" ? 410 : 620, now);
      if (kind === "land") oscillator.frequency.exponentialRampToValueAtTime(920, now + .08);
      gain.gain.setValueAtTime(.0001, now);
      gain.gain.exponentialRampToValueAtTime(kind === "spin" ? .035 : .055, now + .012);
      gain.gain.exponentialRampToValueAtTime(.0001, now + (kind === "spin" ? .14 : .24));
      oscillator.connect(gain); gain.connect(audioContext.destination);
      oscillator.start(now); oscillator.stop(now + .25);
    } catch (_) { /* Audio is optional and can be disabled by browser policy. */ }
  }

  function burstConfetti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = els.confetti;
    const context = canvas.getContext("2d");
    if (!context) return;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * scale);
    canvas.height = Math.floor(window.innerHeight * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    const particles = Array.from({ length: 48 }, () => ({
      x: window.innerWidth * (.25 + Math.random() * .5), y: window.innerHeight * .3,
      vx: (Math.random() - .5) * 7, vy: -2 - Math.random() * 6,
      size: 3 + Math.random() * 5, angle: Math.random() * 6.28, spin: (Math.random() - .5) * .18,
      color: ["#ed2939", "#e7b86e", "#f7f0e6", "#92a4dd"][Math.floor(Math.random() * 4)], life: 1
    }));
    let frame = 0;
    function draw() {
      context.clearRect(0, 0, canvas.width / scale, canvas.height / scale);
      particles.forEach((particle) => {
        particle.x += particle.vx; particle.y += particle.vy; particle.vy += .12; particle.angle += particle.spin; particle.life -= .012;
        context.save(); context.translate(particle.x, particle.y); context.rotate(particle.angle); context.globalAlpha = Math.max(0, particle.life); context.fillStyle = particle.color;
        context.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * .65); context.restore();
      });
      if (++frame < 82 && particles.some((particle) => particle.life > 0)) requestAnimationFrame(draw);
      else context.clearRect(0, 0, canvas.width / scale, canvas.height / scale);
    }
    requestAnimationFrame(draw);
  }

  els.spin.addEventListener("click", spin);
  els.again.addEventListener("click", spin);
  els.save.addEventListener("click", toggleSave);
  els.runtime.addEventListener("change", () => { updatePoolCount(); clearCurrentResult(); });
  els.avoidRepeats.addEventListener("click", () => {
    const active = els.avoidRepeats.getAttribute("aria-checked") !== "true";
    els.avoidRepeats.setAttribute("aria-checked", String(active));
    els.avoidRepeats.classList.toggle("is-on", active);
  });
  els.clearHistory.addEventListener("click", () => {
    history = [];
    seen = [];
    writeStore(storageKeys.history, history); writeStore(storageKeys.seen, seen);
    renderHistory();
    showToast("History cleared. The wheel is a clean slate.");
  });
  els.soundToggle.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    els.soundToggle.setAttribute("aria-pressed", String(soundEnabled));
    els.soundLabel.textContent = soundEnabled ? "Sound on" : "Sound off";
    if (soundEnabled) playSound("land");
  });

  buildMoodButtons();
  drawWheel(library.slice(0, 8));
  renderHistory();
  renderSaved();
  updatePoolCount();
})();
