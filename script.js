let currentStep = 0,
  yesSize = 1,
  currentOpenedIndex = -1;
let openedBoxes = [false, false, false, false],
  typingTimer;
let finishedReasons = [false, false, false, false],
  hasTypedFinal = false;
let scanTimer,
  startX = 0,
  isDragging = false;

const introSong = document.getElementById("song-intro");
const finalSong = document.getElementById("song-final");

const questions = [
  {
    q: "klo aku haus banget nih, aku bakal beli minum apa??",
    imgA: "taro.jpeg",
    imgB: "lemontea.jpeg",
    correct: "b",
  },
  {
    q: "diantara 2 ini, favorit aku yg mana coba??",
    imgA: "bakso.jpeg",
    imgB: "mieayam.jpeg",
    correct: "a",
  },
  {
    q: "klo ada 2 eskrim ini, aku bakal lebih pilih mana??",
    imgA: "eskrimbuah.jpeg",
    imgB: "eskrimcoklat.jpeg",
    correct: "a",
  },
  {
    q: "coba pilih, mana tim mpl yg poke beb??",
    imgA: "rrq.jpeg",
    imgB: "evos.jpeg",
    correct: "b",
  },
  {
    q: "wkwkwkwkwkw candaa ipos pemss\nnextt, klo versi aku enakan mana point atau kopken?? kamu tau??",
    imgA: "kopken.jpeg",
    imgB: "point.jpeg",
    correct: "b",
  },
  {
    q: "aku lebih hobi ngapainn diantara 2 inii??",
    imgA: "menonton.jpeg",
    imgB: "membaca.jpeg",
    correct: "a",
  },
  {
    q: "terakhirr, cowo ganteng versi akuu coba tebakk!!",
    imgA: "zoro.jpeg",
    imgB: "kamu.jpeg",
    correct: "b",
  },
];

const errorMessages = [
  "t-taro enak sih tapi klo lagi haus makin tambah haus ૮ ◞ ﻌ ◟ อ",
  "aku gasuka mi ayam, kok kamu gatau sih?! ٩(๑`^´๑)۶",
  "parahsihh, ga mengenal pacarnya sendiri:'",
  "plisss deh yaa, yg fakta fakta ajaa",
  "kopken banget nih yg aku sukaa menurut kamu (╹ -╹)?",
  "yahhh, kukira kamu tau banget soal aku hmm",
  "zorooo gantenggggg siehhhh, tapi kali ini aku ga pilih zoro hehe",
];

const reasons = [
  "Sayanggggggg.\nSesuai lirik-lirik yg ada di lagu inii...aku mau kasih tau klo aku sayang sama kamu karena kamu itu orang yg keren bangett buat akuu.\nBtw aku lagi suka banget sama lagu ini semenjak nonton filmnya bareng kamu, karena liriknya bener bener ngegambarin kamu dan aku selalu terharu dengerin nya, coba kamu dengerin juga deh.\nKarena selama bareng kamu aku udah belajar banyak hal, aku banyak perbaiki cara berpikir ku, aku perlahan mulai perbaiki cara ku bersikap ke orang lain, aku jadi selalu semangat setiap hari untuk hidupku karena ngeliat semangat yg kamu punya, aku jg masih mau terus jadi yg lebih baik lagi bareng kamu dan aku harap kamu selalu bersedia untuk itu ya?\nKlo ga sama kamu, aku mungkin ga akan tau klo ternyata sama orang yg tepat itu, kita bakal selalu dikasih arahan dan nerima arahan untuk hal hal yg baik yaa....\nPliss jangan insecure soal apapun, kamu hebatt karena udah selalu mau jadi yg lebih baik buat diri kamu, buat aku, buat kita.\n I'm so proud of youu gantenggnyaa akuu",
  "Aku juga mau bilang klo...\nAku mau sama kamu itu karna kamu adalah orang yg lucuuu\nKita punya selera humor yg sama, aku pikir hidupku jauh lebih seru aja klo di isi sama orang-orang yg selera humornya sama ky aku dan ternyata pikiran ku itu ga salah.\nSemenjak kenal kamu, hidupku isinya lebih sering ngetawain hal-hal yg gajelas, lagi sedih pun akhirnya tetap selalu ngetawain jokes jokes receh bareng kamu, dulu aku pikir itu aneh tapi ternyata kalo sama orang yg tepat jadi aneh juga menyenangkan.\nTerima kasih yaa sudah memberikan aku kesempatan buat mengenal kamu lebih jauh... klo ga kenal kamu mungkin aku ga akan tau klo ternyata ada orang yg lebih lucu dari aku xixixi\nTapi seriusss, klo ga sama kamu mungkin aku ga akan tau klo ternyata di dunia yg cuma sementara ini ternyata ada yg bisa nerima becandaan recehku, seneng banget klo lagi nge lucu yg ga lucu tapi kamu ngertii dan ketawa jadi ngerasa ga stress sendirian hahaha",
  "Oh btw kamu tau ga? sebuah funfact\nCewe itu lemah di telinga, jadi... aku suka dan sayang sama kamu karena dari awal, kamu adalah orang baik yg selalu mau jadi pendengar segala keluh kesahku. Padahal kita cuma stranger waktu itu... aku suka cara kamu ngasih pertanyaan ke aku, cara kamu ngasih jawaban untuk segala jenis pertanyaanku, cara kamu ngasih pendapat-pendapat kamu, dan cara kamu nasehatin aku. aku tau kadang kamu sendiri juga lagi capek-capeknya sama hidup kamu, tapi... terima kasih ya sayang sudah mau selalu hadir buat aku ditengah cape nya kamu dan selalu bersedia jadi tempatku pulang.\nKamu itu bener bener definisi tempat untuk pulang yg selama ini aku mau\nSemoga aku juga bisa jadi tempat ternyaman kamu buat pulang ya sayang, semoga orangnya selalu aku, rasanya seneng banget dan aku selalu berharap semoga kamu itu cinta yg selalu aku minta sama Allah (๑♥‿♥๑)",
  "Aku... sayang sama kamu karena itu kamu\nSebenarnya yg paling penting, aku sayang sama kamu ya karna menurut ku emang kamu orangnya. Aku suka klo kamu lagi jadi diri kamu sendiri. Kamu gaperlu jadi siapapun disini karena disini kamu cukup jadi diri kamu dan aku akan selalu terima kamu.\nMakanan & minuman favorit kamu, lagu-lagu yg kamu dengerin, hal-hal yg suka kamu lakuin, hal-hal yg ngebuat kamu ga nyaman, aku mau tau lebih banyak dan mau selalu belajar nerima.\nKarena sama kamu aku juga bisa jadi diri ku sendiri dan itu bener-bener ngebuat aku nyaman + menyenangkan.\nKarena kamu bisa ngebuat aku punya sudut pandang lain, sama kamu aku ngerasa kita bisa tumbuh bareng dan ini perasaan yg selalu aku mau dari dulu\nTerima kasih yaa suda mau ajak aku buat belajar dan tumbuh bareng. Aku seneng bisa dapat kesempatan ngerasain 'first love' ini bareng kamuu, cinta yg beneran ngebuat kita ngerti arti cinta. 'love should be fun' dan itu yg lagi aku rasain sekarang bareng kamu, semoga kamu juga ngerasin hal yg sama.\nI’m so lucky to have you in my life bb, i love u everyday dan everꨄ︎ ",
];

const loveMessageFull = `Hihi selamat ulang tahun kesayangan akuuu!
Im so excited soalnya ini ulang tahun pertama kamu yg ada akunya kan?? lucu bangett yaa?? ｡°(°¯᷄◠¯᷅°)°｡.
Sesuai lirik di lagu inii, maaf ya sayang kamu cuma bisa aku rayain kecil-kecilan ky gini. Next year kita buat lebih mewah lagii yuu?? artinya kamu harus terus sama akuuu yaa??.
Di umur kamu yg ke-21 inii, Semoga kamu bisa tetap jadi sosok yg lebih kuat lagii yaa, seberat apapun cobaannya nanti, i hope u stay chill and keep ur heart calm through it all. Please don't be a redflag guy like the people out there bb. Dunia ini uda ga sehat, banyak orang jahatnya, semoga kita bukan salah satunya yaa sayangg??.
Selalu sharing ke aku tentang hari hari kamu yaa?? baik buruk sedih seneng kesel semuanya aku siap buat dengerin. kamu ga perlu takut, ga perlu malu, aku selalu disini. Aku bakal selalu nerima semua keluhan kamu, aku bakal selalu jadi orang yg nerima serapuh apapun kamu.
Semoga kamu sehat selalu, semoga Allah kasih kita umur yg panjang yaa, semoga Allah lancarin semua usaha dan niat baik kamu, semoga hal hal buruk dijauhkan dari kamu, dan insyaAllah semoga ditahun ini satu per satu wishlist kamu bisa kamu dapetin atau bisa kamu raih. Aku akan selalu disini buat nemenin kamu ngeraih itu semua, semoga kita masih selalu bareng di ulang tahun kamu setiap tahunnya yaa, dan semoga kita selalu jadi orang yg berkecukupan yaa nantii, Aamiin.
Kamu harus tau kalo aku akan selalu jadi orang yg bangga sama semua usaha dan semua hal baik yg kamu lakuin, aku juga selalu bangga untuk semua pencapain kamu, and will always be like that.
Terima kasih ya udah mau ngebangun dan ngejalani hubungan yg tenang ini bareng aku. Hubungan yg ga banyak tuntutan, ga banyak kekangan, ga banyak campur tangan oranglain. Terima kasih ya sayang udah sabar banget ngadepin aku yg problematik ini. Terima kasih karna udah saling mau nerima kekurangan satu sama lain. Terima kasih karena selalu kasih aku kesempatan buat jadi lebih baik lagi dan lagi.
Terima kasih udah hadir dan udah mau dengan senang hati nyediain telinga buat segala keluh kesahku. Terimakasih udah selalu mau ngerendahin dan ngelembutin nada bicara kamu ke aku. Terima kasih untuk semua semangat yg kamu kasih ke aku everyday dan semua ungkapan sayang yg suda kamu berikan ke akuu. Terima kasih juga ya sayangg udah mau untuk mencintai dan dicintai, mau untuk apresiasi dan diapresiasi, mau untuk menghargai dan dihargai, dan mau untuk merayakan dan dirayakan bareng akuu.
Semoga aku bisa jadi orang yang selalu kamu pilih gimana dan apapun kondisinya. I hope u can always have a sweet smile everyday and i hope the reason for that smile is always me. Ohh iyaa terakhir, jangan tinggalin sholatnyaa yaaa, se tenang apapun cerita ke manusia kita tetap butuh Allah. Lovee banyak banyak dehhh sayangg, pelukkk (づ> v <)づ♡`;
function toggleAudio() {
  const currentSong =
    document
      .getElementById("surprise-container")
      .classList.contains("hidden") &&
    document.getElementById("album-section").classList.contains("hidden")
      ? introSong
      : finalSong;
  const icon = document.getElementById("music-icon");
  if (currentSong.paused) {
    currentSong.play();
    icon.innerText = "🎵";
  } else {
    currentSong.pause();
    icon.innerText = "🔇";
  }
}

function switchMusic(target) {
  const icon = document.getElementById("music-icon");
  if (target === "final") {
    introSong.pause();
    introSong.currentTime = 0;
    finalSong.play().catch(() => {});
  } else {
    finalSong.pause();
    finalSong.currentTime = 0;
    introSong.play().catch(() => {});
  }
  icon.innerText = "🎵";
}

function gamauTau() {
  yesSize += 0.3;
  document.getElementById("btn-yes").style.transform = `scale(${yesSize})`;
}
function sayangBanget() {
  document.getElementById("love-question-container").classList.add("hidden");
  document.getElementById("welcome-container").classList.remove("hidden");
  confetti({ particleCount: 150 });
}
function startMission() {
  document.getElementById("welcome-container").classList.add("hidden");
  document.getElementById("game-container").classList.remove("hidden");
  updateGame();
}

function updateGame() {
  const current = questions[currentStep];
  document.getElementById("question").innerText = current.q;
  document.getElementById("img-a").src = current.imgA;
  document.getElementById("img-b").src = current.imgB;
}

function checkChoice(choice) {
  if (choice === questions[currentStep].correct) {
    currentStep++;
    confetti({ particleCount: 40 });
    if (currentStep < questions.length) {
      updateGame();
    } else {
      document.getElementById("game-container").classList.add("hidden");
      document.getElementById("scan-container").classList.remove("hidden");
    }
  } else {
    alert(errorMessages[currentStep]);
  }
}

function startScan() {
  const res = document.getElementById("scan-result");
  const line = document.getElementById("scan-line");
  document.getElementById("scan-area").classList.add("scanning");
  line.classList.remove("hidden");
  res.classList.remove("hidden");
  let p = 0;
  scanTimer = setInterval(() => {
    p += Math.floor(Math.random() * 15) + 5;
    if (p >= 100) {
      clearInterval(scanTimer);
      res.innerText = "akses berhasill !!";
      line.classList.add("hidden");
      confetti({ particleCount: 100 });
      setTimeout(() => {
        document.getElementById("scan-container").classList.add("hidden");
        document.getElementById("kado-section").classList.remove("hidden");
        document.getElementById("music-toggle").classList.remove("hidden");
        switchMusic("intro");
      }, 1000);
    } else {
      res.innerText = `Scanning... ${p}%`;
    }
  }, 200);
}

function stopScan() {
  document.getElementById("scan-area").classList.remove("scanning");
  document.getElementById("scan-line").classList.add("hidden");
  clearInterval(scanTimer);
  const res = document.getElementById("scan-result");
  if (!res.innerText.includes("berhasill"))
    res.innerText = "jangan dilepass dongg.";
}

function openReason(index) {
  clearTimeout(typingTimer);
  const rText = document.getElementById("reason-text");
  rText.innerHTML = "";
  document.getElementById("reason-modal").classList.remove("hidden");
  currentOpenedIndex = index;
  openedBoxes[index] = true;
  if (finishedReasons[index]) {
    rText.innerText = reasons[index];
  } else {
    let i = 0;
    function type() {
      if (i < reasons[index].length) {
        rText.innerHTML += reasons[index].charAt(i);
        i++;
        typingTimer = setTimeout(type, 40);
      } else {
        finishedReasons[index] = true;
      }
    }
    type();
  }
  confetti({ particleCount: 30 });
}

function closeReason() {
  clearTimeout(typingTimer);
  document.getElementById("reason-modal").classList.add("hidden");
  document.getElementById(`gift-${currentOpenedIndex}`).innerHTML = "-`♡´-";
  if (currentOpenedIndex + 1 < 4) {
    document
      .getElementById(`gift-${currentOpenedIndex + 1}`)
      .classList.remove("opacity-50", "pointer-events-none");
  }
  if (openedBoxes.every((b) => b)) {
    document.getElementById("next-to-final").classList.remove("hidden");
  }
}

function showFinalSurprise() {
  document.getElementById("kado-section").classList.add("hidden");
  document.getElementById("album-section").classList.add("hidden");
  document.getElementById("surprise-container").classList.remove("hidden");
  if (finalSong.paused) switchMusic("final");
  const tText = document.getElementById("typing-text");
  clearTimeout(typingTimer);
  if (hasTypedFinal) {
    tText.innerText = loveMessageFull;
  } else {
    tText.innerText = "";
    let i = 0;
    function type() {
      if (i < loveMessageFull.length) {
        tText.innerHTML += loveMessageFull.charAt(i);
        i++;
        typingTimer = setTimeout(type, 45);
      } else {
        hasTypedFinal = true;
      }
    }
    type();
  }
}

function backToReasons() {
  clearTimeout(typingTimer);
  document.getElementById("surprise-container").classList.add("hidden");
  document.getElementById("kado-section").classList.remove("hidden");
  switchMusic("intro");
}

// LOGIKA DRAG ALBUM
function openAlbum() {
  document.getElementById("surprise-container").classList.add("hidden");
  document.getElementById("album-section").classList.remove("hidden");
  const pages = document.querySelectorAll(".page");
  pages.forEach((p, i) => {
    p.style.zIndex = pages.length - i;
    p.addEventListener("mousedown", handleDragStart);
    p.addEventListener("touchstart", handleDragStart);
  });
  window.addEventListener("mousemove", handleDragMove);
  window.addEventListener("touchmove", handleDragMove);
  window.addEventListener("mouseup", handleDragEnd);
  window.addEventListener("touchend", handleDragEnd);
}

function handleDragStart(e) {
  isDragging = true;
  startX = e.type === "mousedown" ? e.pageX : e.touches[0].pageX;
}

function handleDragMove(e) {
  if (!isDragging) return;
}

function handleDragEnd(e) {
  if (!isDragging) return;
  isDragging = false;
  const endX = e.type === "mouseup" ? e.pageX : e.changedTouches[0].pageX;
  const diff = startX - endX;
  if (diff > 50) flipNext();
  else if (diff < -50) flipPrev();
}

function flipNext() {
  const pages = document.querySelectorAll(".page");
  for (let i = 0; i < pages.length; i++) {
    if (!pages[i].classList.contains("flipped")) {
      pages[i].classList.add("flipped");
      pages[i].style.zIndex = i + 1;
      break;
    }
  }
}

function flipPrev() {
  const pages = document.querySelectorAll(".page");
  for (let i = pages.length - 1; i >= 0; i--) {
    if (pages[i].classList.contains("flipped")) {
      pages[i].classList.remove("flipped");
      pages[i].style.zIndex = pages.length - i;
      break;
    }
  }
}

function backToFinalMessage() {
  document.getElementById("album-section").classList.add("hidden");
  document.getElementById("surprise-container").classList.remove("hidden");
}

for (let j = 0; j < 50; j++) {
  const s = document.createElement("div");
  s.className = "star";
  s.style.left = Math.random() * 100 + "vw";
  s.style.top = Math.random() * 100 + "vh";
  s.style.setProperty("--dur", Math.random() * 3 + 2 + "s");
  document.body.appendChild(s);
}
