const navBar = document.getElementById('nav-bar');
const learnSection = document.getElementById('learn-section');
const faqSection = document.getElementById('faq-section');
const footerSection = document.getElementById('footer-section');
function removeActiveClass() {
  activeBtn = document.getElementsByClassName('active-btn');
  for (const btn of activeBtn) {
    btn.classList.remove('active-btn');
  }
}
const allLesson = async () => {
  const response = await fetch(
    'https://openapi.programming-hero.com/api/levels/all'
  );
  const elements = await response.json();
  showAllLesson(elements.data);
};
const showAllLesson = elements => {
  const lessonContainer = document.getElementById('lesson-container');
  lessonContainer.innerHTML = '';
  elements.forEach(element => {
    console.log(element);
    const lessonButton = document.createElement('button');
    lessonButton.innerHTML = `
    <button id="btn-${element.level_no}" onclick="loadWords('${element.level_no}')" class="btn btn-outline text-[#422AD5] hover:bg-[#422AD5] hover:text-white"><i class="fa-solid fa-book-open"></i> lesson-${element.level_no}</button>
    `;
    lessonContainer.appendChild(lessonButton);
  });
};

const loadWords = async words => {
  show('spinner');
  const res = await fetch(
    `https://openapi.programming-hero.com/api/level/${words}`
  );
  const data = await res.json();
  removeActiveClass();
  const btnClicked = document.getElementById(`btn-${words}`);
  btnClicked.classList.add('active-btn');
  makeHide('spinner');
  showWords(data.data);
};
const showWords = elements => {
  const wordsContainer = document.getElementById('words-container');
  wordsContainer.innerHTML = '';
  if (elements.length == 0) {
    wordsContainer.innerHTML = `
    <div class="col-span-3 flex flex-col justify-center items-center lg:w-300 mx-auto">
       <img src="./assets/alert-error.png" alt="">
       <small class='font-[Hind_Siliguri] my-2'>এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</small>
       <h2 class='text-2xl font-[Hind_Siliguri]'>নেক্সট Lesson এ যান</h2>
    </div>`;
    return;
  }
  elements.forEach(element => {
    console.log(element);
    const div = document.createElement('div');
    div.innerHTML = `<div class="card card-border bg-base-100 shadow-md rounded-md text-center w-70 h-50 border-gray-200 hover:bg-green-50 cursor-pointer">
          <div class="card-body mx-auto">
            <h2 class="text-xl font-bold text-center">${element.word}</h2>
            <h2 class="text-center">meaning / pronunciation</h2>
            <h2 class="font-[Hind_Siliguri] text-lg">${
              element.meaning || 'অর্থ পাওয়া যায় নি'
            }/${element.pronunciation || 'not found'}</h2>
            <div class="card-actions justify-between">
              <i class="fa-solid fa-circle-info cursor-pointer" onclick="wordsDetails('${
                element.id
              }')"></i>
              <i class="fa-solid fa-volume-high cursor-pointer" onclick="pronounceWord('${
                element.word
              }')"></i>
            </div>
          </div>
        </div>
    `;
    wordsContainer.append(div);
  });
};
const wordsDetails = async wordId => {
  const response = await fetch(
    `https://openapi.programming-hero.com/api/word/${wordId}`
  );
  const wordData = await response.json();
  showWordDetails(wordData.data);
};
function showWordDetails(wordDetails) {
  document.getElementById('word-details').showModal();
  const wordContainer = document.getElementById('word-container');

  wordContainer.innerHTML = `
  <!-- word details card -->
<div class="card bg-base-200 shadow-md">
  <div class="card-body text-start border-gray-200 rounded-md">
    <h2 class="text-xl font-bold">${
      wordDetails.word || 'Unknown Word'
    } (<i class="fa-solid fa-microphone"></i>: <span class="font-[Hind_Siliguri]">${
    wordDetails.pronunciation || 'not found'
  }</span>)</h2>
    <h2>Meaning</h2>
    <h2 class="font-[Hind_Siliguri]">${
      wordDetails.meaning || 'অর্থ পাওয়া যায় নি'
    }</h2>
    <h2>Example</h2>
    <h2>${wordDetails.sentence || 'no example provide'}</h2>
    <h2 class="font-[Hind_Siliguri]">সমার্থক শব্দগুলো</h2>
    <div class="flex gap-3 justify-center items-center">
      <div class="card p-2 bg-green-100">${
        wordDetails.synonyms[0] || 'not found'
      }</div>
      <div class="card p-2 bg-green-100">${
        wordDetails.synonyms[1] || 'not found'
      }</div>
      <div class="card p-2 bg-green-100">${
        wordDetails.synonyms[2] || 'not found'
      }</div>
    </div>
  </div>
</div>`;
}

// loadWords();
allLesson();
// wordsDetails();
const enterName = document.getElementById('enter-name');
const enterPassword = document.getElementById('enter-password');

function getStarted() {
  const nameValue = enterName.value.trim();
  const passwordValue = enterPassword.value.trim();
  if (nameValue === '' || !isNaN(nameValue)) {
    alert(' "Please enter your name!"');
    return;
  }
  if (passwordValue === '123456') {
    navBar.classList.remove('undercover');
    learnSection.classList.remove('undercover');
    faqSection.classList.remove('undercover');
    footerSection.classList.remove('undercover');
    Swal.fire({
      title: 'অভিনন্দন!',
      text: 'চলুন আজ মজার কিছু শিখি',
      icon: 'success',
      draggable: true,
    });
  } else {
    alert('Invalid password! Try again');
  }
}
function logOut() {
  navBar.classList.add('undercover');
  learnSection.classList.add('undercover');
  faqSection.classList.add('undercover');
  alert('logout successfully');
}
const makeHide = id => {
  document.getElementById(id).style.display = 'none';
};

const show = id => {
  document.getElementById(id).style.display = 'block';
};

const allWords = async () => {
  const response = await fetch(
    'https://openapi.programming-hero.com/api/words/all');
  const data = await response.json();
  showAllData(data.data);
  
}
function showAllData(words) {
  console.log(typeof words);
  words.forEach((word) => {
    pronounceWord(word);
    
  })
  
}
 function pronounceWord(word) {
   const utterance = new SpeechSynthesisUtterance(word);
   utterance.lang = 'en-EN'; // English
   window.speechSynthesis.speak(utterance);
}
//  allWords()