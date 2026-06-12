 
const messages = [
"Wo ai ni ❤️",
"I love you 💕",
"Te quiero 😍",
"Je t'aime 💘",
"Ich liebe dich ❤️",
"Ti amo 💘",
"Aishiteru 💕",
"Saranghae 😍",
"Ya tebya liubliu ❤️",
"Ana behibak 🥰",
"Ani ohev otach 💕",
"Eu te amo 🥰",
"Seni seviyorum 😍",
"Main tumse pyar karta hoon ❤️",
"Ami tomake bhalobashi 💕",
"S'agapo 😍",
"Jag älskar dig 🥰",
"Jeg elsker deg ❤️",
"Jeg elsker 🥰",
"Ik hou van je ❤️",
"Kocham cię 🥰",
"Miluji tě 💕",
"Milujem ťa 😍",
"Szeretlek 🥰",
"Te iubesc ❤️",
"Volim te 😍",
"Obicham te 🥰",
"Ljubim te ❤️",
"Te dua 🥰",
"Te sakam 💘",
"Ég elska þig 💕",
"Rakastan sinua 🥰",
"Ma armastan sind ❤️",
"Aš tave myliu 😍",
"Es tevi mīlu 🥰",
"Em yêu anh 😍",
"Chan rak khun ❤️",
"Mahal kita 🥰",
"Saya cintakan awak 💕",
"Saya cinta kamu 🥰",
"Nakupenda ❤️",
"Ngiyakuthanda 🥰",
"Ke a go rata ❤️",
"Naku penda 🥰",
"Maite zaitut 🥰",
"T'estimo 💕",
"Rwy'n dy garu di 🥰",
"Tá grá agam ort ❤️",
"Tha gaol agam ort 💘",
"Eg elski teg 💕",
"Is tu gràdh na h-alba 💕",
"Ja ciabie kachaju 🥰",
"Jien inħobbok ❤️",
"Mi amas vin 😍",
"Men seni jaksy kuremіn ❤️",
"Menin seni süyöm 💕",
"Mən səni sevirəm 🥰",
"me shens miq'varxar ❤️",
"Es kez sirum em 🥰",
"Mo̱i to̱mak bhal po̱ŋkho̱ 😍",
"Main tujhse pyar karta hoon ❤️",
"Ma tapailai maya garchhu 💘",
"Mu tumaku bhalapaee 🥰",
"Main tainu pyaar karda haan 💕",
"Waan ku jeclahay 💘",
"Man toro dust medoram ❤️",
"Ya tebe kokhaju 💘",
"Main tum se pyar karta hoon 🥰",
"Men seni sevaman ❤️",
"Mo nifẹ rẹ 😍",
"Ngiyakuthanda 💕"
  
];


function createTextBubble() {
  const bubble = document.createElement("div");

  bubble.className = "text-bubble";


  bubble.innerText = messages[Math.floor(Math.random() * messages.length)];


  const left = Math.random() * 80 + 10;
  const top = Math.random() * 80 + 10;


  bubble.style.position = "absolute";
  bubble.style.left = left + "vw";
  bubble.style.top = top + "vh"; 

  
  const container = document.getElementById("bubbles-text");
  container.appendChild(bubble);

  
  setTimeout(() => {
    const rect = bubble.getBoundingClientRect(); 


    if (rect.right > window.innerWidth) {
      const newLeft = window.innerWidth - rect.width - 10;
      bubble.style.left = `${newLeft}px`;
    }


    if (rect.bottom > window.innerHeight) {
      const newTop = window.innerHeight - rect.height - 10;
      bubble.style.top = `${newTop}px`;
    }


    if (rect.left < 0) {
      bubble.style.left = "10px";
    }


    if (rect.top < 0) {
      bubble.style.top = "10px";
    }
  }, 10);

  setTimeout(() => {
    bubble.remove();
  }, 8000);
}


setInterval(createTextBubble, 500);
