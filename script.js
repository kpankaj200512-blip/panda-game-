// ===== Animals =====
const animals = [
  "🐼","🦊","🐶","🐱","🐰","🐻","🐨","🦁","🐯","🐵","🐸","🐹"
];

// ===== Random Dialogues =====
const dialogues = [
  "🐷 Oye suar 😂 itni der se kya soch rahi hai? Answer de na.",
  "🦊 Tu itna attitude lekar aayi hai ya raste me utha ke layi hai? 😏",
  "🐼 Sach bata... tu game jeetne aayi hai ya bas nautanki karne? 🤣",
  "🐶 Tujhe dekh ke lagta hai overthinking tera full-time job hai. 😂",
  "🐱 Aaj to tu kaafi shareef ban rahi hai... yakeen hi nahi ho raha. 🤨",
  "🐼 Ek baat bolun? Tu thodi si pagal hai... aur wahi teri best baat hai. 😂",
  "🦊 Galat answer diya to officially 'Cute Suar 🐷' declare kar dunga. 🤭",
  "🐶 Tu itni der lagayegi to panda bhi so jayega. 🐼😴",
  "🐱 Teri shakal bol rahi hai ki answer guess karne wali hai. 😂",
  "🐼 Challenge accept kar... ya phir maan le ki tu darr gayi. 😏",
  "💖 Tu smile karti hai na... game ka mood aur achha ho jata hai. 😊",
  "🌸 Game apni jagah... par tu kaafi interesting nikli. 😌",
  "🐼 Tu cute banne ki acting karti hai ya naturally hi aisi hai? 😏",
  "🦊 Warning: Zyada cute mat ban... game pe focus hi nahi ho raha. 😂",
  "💫 Teri vibe kaafi achhi hai... bas itna hi bolunga. 😊",
  "🐶 Ek secret... tere replies ka wait game se zyada interesting hai. 😏",
  "🌼 Tu jeete ya haare... entertainment to full hai. 😂",
  "🐱 Tu itni innocent banne ki koshish mat kar... main maanta nahi. 😌",
  "🐼 Aaj tu jeet gayi to bhi mazaak udaunga... haar gayi to bhi. 🤣",
  "💖 Waise tu thodi si dangerous hai... smile se hi hara deti hai. 😏"
];

// ===== 21 Questions (Final List with Teasing WhatsApp Request) =====
const questions = [
  {
    question: "1. 🐼 Kya tujhe lagta hai main tujhe zyada tang karta hu ya tu secretly enjoy karti hai? 😏",
    options: ["😤 Tang bohot karte ho tum!", "🤫 Secretly thoda enjoy toh karti hoon."]
  },
  {
    question: "2. 🦊 Kya tu kabhi meri chat khol ke sochti hai 'ye banda phir aa gaya'? 😂",
    options: ["🤦‍♀️ Haan... har baar yahi aata hai!", "😌 Nahi, main toh reply ka wait karti hoon."]
  },
  {
    question: "3. 🐱 Kya tujhe darr hai ki main tera favourite pagal dost ban sakta hu? 🤪",
    options: ["😱 Bilkul nahi, itna pagal nahi chahiye!", "🤭 Darr toh hai, shayad ban hi chuke ho."]
  },
  {
    question: "4. 🦁 Kya tu maanegi ki teri aadhi smile ka reason main ho sakta hu? 😌",
    options: ["🙄 Bohot bada waham hai tumhara!", "🫣 Maan leti hoon, thodi hasi toh aa hi jati hai."]
  },
  {
    question: "5. 🐰 Kya tu kabhi mujhe reply dene se pehle sochti hai ki kya likhu? 👀",
    options: ["🥱 Jo dimaag mein aata hai bol deti hoon.", "🤫 Haan, thoda sochna toh padta hai."]
  },
  {
    question: "6. 🐻 Kya tu mujhe block karne ka soch chuki hai ya abhi tak himmat nahi hui? 😂",
    options: ["😈 Roz sochti hoon, bas chhod deti hoon.", "😌 Block kyu karungi? Tum thode cute ho."]
  },
  {
    question: "7. 🐵 Kya tu meri tareef karegi ya phir attitude dikhayegi? 😜",
    options: ["😎 Attitude toh hamesha upar rahega!", "🥰 Chalo thodi tareef kar hi deti hoon."]
  },
  {
    question: "8. 🐹 Kya tujhe lagta hai main cute hu ya sirf overconfident? 🤭",
    options: ["😂 Cute door-door tak nahi ho, bas overconfident!", "❤️ Thode se cute toh ho waise."]
  },
  {
    question: "9. 🐨 Kya tu kabhi meri koi baat yaad karke hasi hai? 😂",
    options: ["🙄 Bilkul nahi, main itni fattu nahi hoon.", "🙈 Haan, kuch baatein sach mein funny hoti hain."]
  },
  {
    question: "10. 🐸 Kya tu mujhe ek din ke liye apna favourite insaan bana sakti hai? 😏",
    options: ["❌ Ek din bhi bohot zyada hai tumhare liye!", "🤫 Chalo, sirf ek din ke liye permission di."]
  },
  {
    question: "11. 🐯 Kya tu agree karegi ki hum dono ki nok-jhok thodi zyada interesting hai? 😂",
    options: ["🤦‍♀️ Interesting nahi, headache hai poora!", "🤩 Haan, isme toh bohot maza aata hai."]
  },
  {
    question: "12. 🐼 Kya tu kabhi meri wajah se bina reason khush hui hai? 😊",
    options: ["😤 Meri khushi ka tumse koi lena dena nahi!", "😇 Haan, tumhare pagalpan se mood achha ho jata hai."]
  },
  {
    question: "13. 🦊 Kya tu mujhe sudharna chahegi ya meri pagalpan enjoy karegi? 🤣",
    options: ["🛠️ Tujhe sudharna toh impossible hai!", "🤪 Pagalpan enjoy karna zyada easy hai."]
  },
  {
    question: "14. 🐱 Kya tu maanegi ki main thoda annoying hu… par thoda cute bhi? 😌",
    options: ["💯 Sirf annoying ho, cute bilkul nahi!", "🥰 Haan, dono ka perfect package ho."]
  },
  {
    question: "15. 🦁 Kya tu sach bataegi ya phir se bachne ki koshish karegi? 😏",
    options: ["🤫 Haan, aaj saare sach ugal dungi.", "😜 Bachna toh meri speciality hai!"]
  },
  {
    question: "16. 🐻 [TRAP] Agar main 1 din ke liye gayab ho jaun to notice karegi ya party manayegi? 😂",
    options: ["🥳 Full on DJ lagakar party manaugi!", "🥺 Pehle hi ghante dhoodna shuru kar dungi."]
  },
  {
    question: "17. 🐵 [TRAP] Agar main tujhe ek secret nickname du to accept karegi ya complain karegi? 😜",
    options: ["👊 Complain kya, seedha dande se pitayi hogi!", "🥰 Dekhte hain kya nickname dete ho."]
  },
  {
    question: "18. 🐹 [TRAP] Agar hum dono ek team banaye to jeetenge ya ladte rahenge? 🤣",
    options: ["🥊 Hum toh pehli minute se hi lad padenge!", "🏆 Team banayi toh sabko hara denge."]
  },
  {
    question: "19. 🐨 [TRAP] Agar tujhe meri ek aadat change karni ho to kya karegi? 👀",
    options: ["🤐 Yeh jo tum bohot bolte ho, ise silent karungi.", "😌 Kuch badalne ki zaroorat nahi hai."]
  },
  {
    question: "20. 🐼 Kya is game ke baad humari dosti pehle se thodi aur pakki ho gayi? 😉💖",
    options: ["😏 Zyada udd mat, jaisi thi waisi hi hai!", "🙈 Maan leti hoon, thodi aur bonding ho gayi."]
  },
  {
    question: "21. 💖 [PREMIUM TASK] Okay, so typing on this site is exhausting. How about you drop your WhatsApp number below so we can continue our sweet fights there? 😉📞",
    options: ["🙄 Fine! Only because you requested so 'nicely'.", "🙈 Okay, but you owe me a treat for this!"]
  }
];

// Variables
let current = 0;
let userAnswers = [];

// Elements
const animal = document.getElementById("animal");
const dialogue = document.getElementById("dialogue");
const question = document.getElementById("question");
const buttons = document.querySelectorAll("#options button");
const count = document.getElementById("count");
const progress = document.getElementById("progress-bar");

function randomAnimal(){
  if(animal) {
    animal.innerHTML = animals[Math.floor(Math.random() * animals.length)];
  }
}

function randomDialogue(){
  if(dialogue) {
    dialogue.innerHTML = dialogues[Math.floor(Math.random() * dialogues.length)];
  }
}

function loadQuestion(){
  if(current >= questions.length){
      finishGame();
      return;
  }

  randomAnimal();
  randomDialogue();

  const customInput = document.getElementById("custom-input");
  if(customInput) customInput.value = "";

  if(question) question.innerHTML = questions[current].question;
  if(buttons.length >= 2) {
    buttons[0].innerHTML = questions[current].options[0];
    buttons[1].innerHTML = questions[current].options[1];
  }
  if(count) count.innerHTML = (current + 1) + "/" + questions.length;
  if(progress) progress.style.width = ((current) / questions.length) * 100 + "%";
}

function answer(choice){
  const qText = questions[current].question;
  const aText = questions[current].options[choice];
  
  userAnswers.push(`Sawal ${current + 1}: ${qText}\nJawab ➡️ ${aText}\n`);

  current++;
  loadQuestion();
}

function submitCustomAnswer(){
  const customInput = document.getElementById("custom-input");
  if(!customInput) return;

  const customVal = customInput.value;

  if (customVal.trim() === "") {
      alert("😜 Arre kuch toh likho, khali submit mat karo!");
      return;
  }

  const qText = questions[current].question;
  userAnswers.push(`Sawal ${current + 1}: ${qText}\nJawab (Custom) ➡️ ${customVal}\n`);

  customInput.value = "";
  current++;
  loadQuestion();
}

function finishGame(){
  if(document.getElementById("question-area")) document.getElementById("question-area").style.display = "none";
  if(document.querySelector(".progress")) document.querySelector(".progress").style.display = "none";
  if(document.getElementById("dialogue")) document.getElementById("dialogue").style.display = "none";
  if(document.getElementById("reward")) document.getElementById("reward").style.display = "block";
}

function submitWish(){
  const wishInput = document.getElementById("wish");
  if(!wishInput) return;
  
  const wish = wishInput.value;

  if (wish.trim() === "") {
      alert("😜 Arre reward to likho!");
      return;
  }

  userAnswers.push(`🎁 MERI WISH / REWARD: \n"${wish}"`);

  // Message formatting
  const rawMessage = `Hey! Maine tumhara Cute Animal Challenge complete kar liya hai! 🐼💖\n\n` + userAnswers.join("\n");
  const encodedMessage = encodeURIComponent(rawMessage);

  // Direct Email configuration (Pankaj's Email ID)
  const myEmail = "Kpankaj200512@gmail.com";
  const destinationLink = `mailto:${myEmail}?subject=Panda Game Answers! 🐼&body=${encodedMessage}`;

  window.location.href = destinationLink;
}

// Start Game
loadQuestion();
