// Shows & Characters
const shows = {
  "Chhota Bheem": ["Bheem", "Chutki", "Raju", "Jaggu"],
  "Motu Patlu": ["Motu", "Patlu", "Dr. Jhatka", "Ghasita"],
  "Shin Chan": ["Shin Chan", "Himawari", "Hiroshi", "Misae"],
  "Doraemon": ["Doraemon", "Nobita", "Shizuka", "Gian", "Suneo"],
  "Roll No 21": ["Kris", "Kanishk", "Pinky", "Babloo"],
  "Vir The Robot Boy": ["Vir", "Dr. Prem", "Robo", "Gadget"],
  "Mighty Raju": ["Raju", "Dholu", "Bholu", "Inspector Happy"],
  "Krishna Balram": ["Krishna", "Balram", "Radha", "Kans"],
  "Little Singham": ["Singham", "Chikki", "Babloo", "Inspector Bhonsle"],
  "Oggy and the Cockroaches": ["Oggy", "Joey", "Dee Dee", "Marky"]
};

// Theme Images
const themeImages = {
  "Chhota Bheem": "images/chhota-bheem.jpg",
  "Motu Patlu": "images/motu-patlu.jpg",
  "Shin Chan": "images/shinchan.jpg",
  "Doraemon": "images/doraemon.jpg",
  "Roll No 21": "images/rollno21.jpg",
  "Vir The Robot Boy": "images/vir.jpg",
  "Mighty Raju": "images/mightyraju.jpg",
  "Krishna Balram": "images/krishna-balram.jpg",
  "Little Singham": "images/little-singham.jpg",
  "Oggy and the Cockroaches": "images/oggy.jpg"
};

// Hero Images
const heroImages = {};
Object.values(shows).flat().forEach(hero => {
  heroImages[hero] = "images/heroes/" + hero.replace(/\s+/g, "_") + ".jpg";
});

// DOM Elements
const themeCards = document.getElementById("themeCards");
const heroCards = document.getElementById("heroCards");
const generateBtn = document.getElementById("generateBtn");
const storyBox = document.getElementById("story");
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const languageSelect = document.getElementById("languageSelect");

let selectedTheme = null;
let selectedHero = null;

// Story Templates
const storyTemplates = {
  en: {
    "Chhota Bheem": ["{hero} went to Dholakpur and played with friends. They helped villagers and had fun adventures. One day, they discovered a hidden treasure and celebrated together."],
    "Motu Patlu": ["{hero} and friends lived in Furfuri Nagar. Motu loved samosas and Patlu helped him think smartly. They discovered a secret map and found a treasure chest."],
    "Shin Chan": ["{hero} was a naughty little boy. Shin Chan and friends went on fun adventures in their town, visiting parks and playing games. Laughter and friendship made every day special."],
    "Doraemon": ["{hero} was a blue robot cat from the future. He helped Nobita and friends with gadgets. Together, they solved problems and had fun adventures every day."],
    "Roll No 21": ["{hero} was a clever student at his school. He and friends fought against evil with courage and celebrated victories together."],
    "Vir The Robot Boy": ["{hero} was a powerful robot boy. He helped the town solve problems and had exciting adventures full of learning and laughter."],
    "Mighty Raju": ["{hero} was a small boy with great powers. He and friends went on adventures, solved problems, and had fun exploring their town."],
    "Krishna Balram": ["{hero} was a brave boy living in Vrindavan. He and Balram went on adventures, helping villagers and learning lessons about courage and kindness."],
    "Little Singham": ["{hero} was a young brave police officer. He solved mysteries, chased villains, and kept the town safe with friends."],
    "Oggy and the Cockroaches": ["{hero} was a blue cat who loved his home. Three naughty cockroaches caused trouble, but Oggy solved problems with clever tricks."]
  },
  ta: {
    "Chhota Bheem": ["{hero} தோலாக்பூருக்கு சென்றார் மற்றும் நண்பர்களுடன் விளையாடினார். அவர்கள் கிராமத்தாருக்கு உதவி செய்தனர் மற்றும் சுவாரஸ்யமான அனுபவங்களை அனுபவித்தனர். ஒரு நாள், அவர்கள் மறைமுகமான புதையல் கண்டறிந்தனர் மற்றும் சேர்ந்து கொண்டாடினர்."],
    "Motu Patlu": ["{hero} மற்றும் நண்பர்கள் ஃபுர்புரி நகரில் வாழ்ந்தனர். மோட்டு சமோசாவை விரும்பினார் மற்றும் பட்லு அவனை அறிவார்ந்த முறையில் உதவினார். அவர்கள் ஒரு ரகசிய வரைபடத்தை கண்டறிந்து புதையல் பெட்டியை கண்டனர்."],
    "Shin Chan": ["{hero} ஒரு நெஞ்சமான சிறுவன். ஷின் சான் மற்றும் நண்பர்கள் அவர்களுடைய நகரில் சுவாரஸ்யமான சாகசங்களில் ஈடுபட்டனர், பூங்காக்கள் செல்லும் மற்றும் விளையாடும். சிரிப்பு மற்றும் நட்பு ஒவ்வொரு நாளையும் சிறப்பாக்கியது."],
    "Doraemon": ["{hero} எதிர்காலத்தில் இருந்து ஒரு நீல ரோபோ பூனை. அவர் நோபிதா மற்றும் நண்பர்களுக்கு சாதனங்களுடன் உதவினார். அவர்கள் சேர்ந்து பிரச்சினைகளை தீர்த்தனர் மற்றும் தினமும் சுவாரஸ்யமான சாகசங்களை அனுபவித்தனர்."],
    "Roll No 21": ["{hero} அவரது பள்ளியில் புத்திசாலியான மாணவர். அவர் மற்றும் நண்பர்கள் தைரியத்துடன் தீமிகளை எதிர்த்து கொண்டார்கள் மற்றும் வெற்றிகளை கொண்டாடினர்."],
    "Vir The Robot Boy": ["{hero} சக்திவாய்ந்த ரோபோ சிறுவன். அவர் நகரத்தின் பிரச்சினைகளை தீர்க்க உதவினார் மற்றும் கற்றலும் சிரிப்பும் நிறைந்த சாகசங்களை அனுபவித்தார்."],
    "Mighty Raju": ["{hero} சிறிய ஆனால் சக்திவாய்ந்த சிறுவன். அவர் மற்றும் நண்பர்கள் சாகசங்களில் ஈடுபட்டனர், பிரச்சினைகளை தீர்த்தனர் மற்றும் அவர்களுடைய நகரத்தை ஆராய்ந்து மகிழ்ந்தனர்."],
    "Krishna Balram": ["{hero} வீரமான சிறுவன், திருவனந்தபுரத்தில் வாழ்ந்தார். அவர் மற்றும் பால்ராம் சாகசங்களில் ஈடுபட்டு கிராமத்தாருக்கு உதவினர் மற்றும் தைரியமும் பண்பும் பற்றிய பாடங்களை கற்றனர்."],
    "Little Singham": ["{hero} இளம் வீரமான காவல்துறை அலுவலர். அவர் மர்மங்களை தீர்த்து, குற்றவாளிகளை பிடித்து, நண்பர்களுடன் நகரத்தை பாதுகாத்தார்."],
    "Oggy and the Cockroaches": ["{hero} தனது வீட்டை நேசித்த நீல பூனை. மூன்று சுயநிர்வாகமான இடுக்குகள் பிரச்சினை ஏற்படுத்தினாலும், ஓக்கி புத்திசாலி யுக்திகளால் பிரச்சினைகளை தீர்த்தார்."]
  }
};

// Expanded filler sentences
const fillerSentences = {
  en: [
    "They played games and laughed a lot.",
    "They explored new places and discovered surprises.",
    "They helped friends in need and felt happy.",
    "Every challenge made them stronger.",
    "They shared snacks and stories.",
    "They solved small problems together.",
    "They learned new things every day.",
    "They danced and sang songs with joy.",
    "They discovered hidden treasures.",
    "They went on exciting adventures.",
    "They met new friends and made memories.",
    "They solved mysteries using their cleverness.",
    "They faced challenges bravely and never gave up.",
    "They enjoyed delicious treats and shared them happily.",
    "They learned important lessons about kindness and courage.",
    "They celebrated every small victory with joy.",
    "They traveled to distant lands full of wonders.",
    "They played musical instruments and sang together.",
    "They painted pictures and created colorful art.",
    "They organized fun games for everyone in the town."
  ],
  ta: [
    "அவர்கள் விளையாடி சிரித்தனர்.",
    "அவர்கள் புதிய இடங்களை ஆராய்ந்து அதிர்ச்சிகளை கண்டுபிடித்தனர்.",
    "அவர்கள் உதவிக்கரம் தேவைப்படுகிற நண்பர்களுக்கு உதவினர் மற்றும் மகிழ்ந்தனர்.",
    "ஒவ்வொரு சவாலும் அவர்களை வலுவானவர்களாக்கியது.",
    "அவர்கள் உண்டிகளை பகிர்ந்தனர் மற்றும் கதைகளைப் பகிர்ந்தனர்.",
    "அவர்கள் சிறிய பிரச்சினைகளை ஒன்றாக தீர்த்தனர்.",
    "அவர்கள் தினமும் புதிய விஷயங்களை கற்றுக்கொண்டனர்.",
    "அவர்கள் மகிழ்ச்சியுடன் பாடல் பாடினர் மற்றும் நடனமாடினர்.",
    "அவர்கள் மறைமுகமான புதையல்களை கண்டுபிடித்தனர்.",
    "அவர்கள் சுவாரஸ்யமான சாகசங்களை அனுபவித்தனர்.",
    "அவர்கள் புதிய நண்பர்களை சந்தித்து நினைவுகளை உருவாக்கினர்.",
    "அவர்கள் புதையல்கள் மற்றும் மர்மங்களை தீர்த்தனர்.",
    "அவர்கள் சவால்களை துணிந்துதான் எதிர்கொண்டனர்.",
    "அவர்கள் சுவையான உணவுகளை பகிர்ந்து மகிழ்ந்தனர்.",
    "அவர்கள் நட்பு மற்றும் பண்பின் பாடங்களை கற்றனர்.",
    "அவர்கள் சிறிய வெற்றிகளை மகிழ்ச்சியுடன் கொண்டாடினர்.",
    "அவர்கள் அற்புதமான இடங்களை பயணித்தனர்.",
    "அவர்கள் இசைக்கருவிகள் வாசித்து பாடினர்.",
    "அவர்கள் படங்களை வரையினர் மற்றும் வண்ணங்களைச் சித்தரித்தனர்.",
    "அவர்கள் நகரத்தில் அனைவருக்கும் கேள்விகள் ஏற்பாடு செய்தனர்."
  ]
};

// ----------------------
// Render Themes and Heroes
// ----------------------
function renderThemes() {
  themeCards.innerHTML = "";
  Object.keys(shows).forEach(theme => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<img src="${themeImages[theme]}" alt="${theme}"><div class="card-title">${theme}</div>`;
    card.onclick = () => selectTheme(theme, card);
    themeCards.appendChild(card);
  });
}

function renderHeroes(list) {
  heroCards.innerHTML = "";
  list.forEach(hero => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<img src="${heroImages[hero] || "images/placeholder.jpg"}" alt="${hero}"><div class="card-title">${hero}</div>`;
    card.onclick = () => selectHero(hero, card);
    heroCards.appendChild(card);
  });
}

function selectTheme(theme, element) {
  selectedTheme = theme;
  selectedHero = null;
  [...themeCards.children].forEach(c => c.classList.remove("selected"));
  element.classList.add("selected");
  generateBtn.disabled = true;
  renderHeroes(shows[theme]);
}

function selectHero(hero, element) {
  selectedHero = hero;
  [...heroCards.children].forEach(c => c.classList.remove("selected"));
  element.classList.add("selected");
  generateBtn.disabled = false;
}

// ----------------------
// Music Control
// ----------------------
musicBtn.addEventListener("click", async () => {
  if (music.paused) {
    await music.play();
    musicBtn.innerText = "🔇 Pause Music";
  } else {
    music.pause();
    musicBtn.innerText = "🔊 Play Music";
  }
});

// ----------------------
// Generate Story (~400 words, no repeats)
// ----------------------
function generateStory() {
  if (!selectedHero || !selectedTheme) return;

  const lang = languageSelect.value; // 'en' or 'ta'
  let baseStory = storyTemplates[lang][selectedTheme][0].replace("{hero}", selectedHero);

  let filler = fillerSentences[lang];
  let usedFiller = new Set();
  let storyWords = baseStory.split(" ");

  while (storyWords.length < 400) {
    if (usedFiller.size === filler.length) usedFiller.clear();
    const available = filler.filter(f => !usedFiller.has(f));
    const sentence = available[Math.floor(Math.random() * available.length)];
    baseStory += " " + sentence;
    usedFiller.add(sentence);
    storyWords = baseStory.split(" ");
  }

  storyBox.innerHTML = `<p>${baseStory}</p>`;
}

generateBtn.addEventListener("click", generateStory);
renderThemes();

// ----------------------
// Stars & Clouds Animation
// ----------------------
function createStars(count = 50) {
  for (let i = 0; i < count; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.top = Math.random() * 100 + "%";
    star.style.left = Math.random() * 100 + "%";
    const size = 5 + Math.random() * 10;
    star.style.width = size + "px";
    star.style.height = size + "px";
    star.style.animationDuration = 5 + Math.random() * 10 + "s";
    document.body.appendChild(star);
  }
}

function createClouds(count = 6) {
  for (let i = 0; i < count; i++) {
    const cloud = document.createElement("div");
    cloud.className = "cloud";
    const width = 100 + Math.random() * 150;
    cloud.style.width = width + "px";
    cloud.style.height = width / 2 + "px";
    cloud.style.top = Math.random() * 60 + "%";
    cloud.style.opacity = 0.2 + Math.random() * 0.3;
    document.body.appendChild(cloud);

    let pos = -width;
    const speed = 1.0 + Math.random() * 0.3;
    function animate() {
      pos += speed;
      cloud.style.left = pos + "px";
      if (pos > window.innerWidth) pos = -width;
      requestAnimationFrame(animate);
    }
    animate();
  }
}

createStars();
createClouds();
const downloadBtn = document.getElementById("downloadBtn");

// Enable download button when a story is generated
generateBtn.addEventListener("click", () => {
    downloadBtn.disabled = false;
});

// Download story as PDF
downloadBtn.addEventListener("click", () => {
    if (!storyBox.innerText) return;

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const storyText = storyBox.innerText;
    const lines = doc.splitTextToSize(storyText, 180); // wrap text

    doc.setFontSize(14);
    doc.text(lines, 15, 20);
    doc.save(`${selectedHero}_story.pdf`);
});
