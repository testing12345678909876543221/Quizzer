// Quizler App - Hebrew-English Flashcard Application

// Data Structure
const appData = {
  wordLists: [],
  currentView: 'homepage',
  currentListId: null,
  currentQuiz: null,
  importBuffer: [],
  stats: {
    totalStudied: 0
  }
};

// Initialize default word list with provided data
function initializeDefaultList() {
  const defaultWords = [
    {english: "a little sth", hebrew: "קצת משהו"},
    {english: "aggressive", hebrew: "תוקפני"},
    {english: "air force", hebrew: "חיל האוויר"},
    {english: "alarm", hebrew: "אזעקה / שעון מעורר"},
    {english: "all is well", hebrew: "הכול בסדר"},
    {english: "all over the place", hebrew: "בכל מקום"},
    {english: "ambassador", hebrew: "שגריר"},
    {english: "arrow", hebrew: "חץ"},
    {english: "artistic", hebrew: "אומנותי"},
    {english: "at fault", hebrew: "אשם"},
    {english: "bank", hebrew: "בנק"},
    {english: "bank account", hebrew: "חשבון בנק"},
    {english: "bargain", hebrew: "מציאה / עסקה טובה"},
    {english: "base", hebrew: "בסיס"},
    {english: "bay", hebrew: "מפרץ"},
    {english: "be expecting (a baby)", hebrew: "להיות בהריון / לצפות לתינוק"},
    {english: "believe it or not", hebrew: "תאמין או לא"},
    {english: "bell", hebrew: "פעמון"},
    {english: "bench", hebrew: "ספסל"},
    {english: "blow up (sth/sb)", hebrew: "לפוצץ / להתפוצץ"},
    {english: "boiled", hebrew: "מבושל"},
    {english: "brake", hebrew: "בלם"},
    {english: "branch", hebrew: "ענף / סניף"},
    {english: "breast", hebrew: "חזה"},
    {english: "brick", hebrew: "לבנה"},
    {english: "bucket", hebrew: "דלי"},
    {english: "bug", hebrew: "חרק / תקלה (במחשב)"},
    {english: "bull", hebrew: "שור"},
    {english: "bunch", hebrew: "חבורה / צרור"},
    {english: "burst into tears", hebrew: "לפרוץ בבכי"},
    {english: "bury", hebrew: "לקבור"},
    {english: "butcher", hebrew: "קצב"},
    {english: "cab", hebrew: "מונית"},
    {english: "cabin", hebrew: "בקתה / תא (מטוס, ספינה)"},
    {english: "catalog/catalogue", hebrew: "קטלוג"},
    {english: "cave", hebrew: "מערה"},
    {english: "certificate", hebrew: "תעודה"},
    {english: "charge", hebrew: "לחייב / תשלום / אחריות"},
    {english: "check in/check out", hebrew: "להירשם כניסה/יציאה (מלון, טיסה)"},
    {english: "Cheers!", hebrew: "לחיים!"},
    {english: "cold", hebrew: "קר / הצטננות"},
    {english: "collar", hebrew: "צווארון"},
    {english: "crash", hebrew: "התרסקות / להתנגש"},
    {english: "cross", hebrew: "לחצות / צלב"},
    {english: "customs", hebrew: "מכס"},
    {english: "date", hebrew: "תאריך / פגישה רומנטית"},
    {english: "deck", hebrew: "סיפון / מרפסת עץ"},
    {english: "defeat", hebrew: "תבוסה / להביס"},
    {english: "devil", hebrew: "שטן"},
    {english: "diagram", hebrew: "תרשים"},
    {english: "difficult", hebrew: "קשה"},
    {english: "dishonest", hebrew: "לא ישר"},
    {english: "disk", hebrew: "דיסק / כונן"},
    {english: "divorce", hebrew: "גירושין"},
    {english: "Don't ask me!", hebrew: "אל תשאל אותי!"},
    {english: "Don't ask!", hebrew: "אל תשאל!"},
    {english: "dreadful", hebrew: "נורא / איום"},
    {english: "drink", hebrew: "לשתות / משקה"},
    {english: "drive", hebrew: "לנהוג"},
    {english: "drop", hebrew: "להפיל / טיפה"},
    {english: "drunk", hebrew: "שיכור"},
    {english: "elbow", hebrew: "מרפק"},
    {english: "engagement", hebrew: "אירוסין"},
    {english: "explode", hebrew: "להתפוצץ"},
    {english: "fall in love", hebrew: "להתאהב"},
    {english: "fasten", hebrew: "לחגור / לסגור"},
    {english: "fly", hebrew: "לטוס / זבוב"},
    {english: "folk", hebrew: "אנשים / עממי"},
    {english: "fool", hebrew: "טיפש / לשטות במישהו"},
    {english: "for fun / for the fun of it", hebrew: "בשביל הכיף"},
    {english: "force", hebrew: "כוח / להכריח"},
    {english: "forehead", hebrew: "מצח"},
    {english: "forgetful", hebrew: "שוכחן"},
    {english: "garage", hebrew: "מוסך"},
    {english: "gate", hebrew: "שער"},
    {english: "gentleman", hebrew: "ג'נטלמן / אדון מנומס"},
    {english: "get away with sth", hebrew: "להתחמק מעונש"},
    {english: "get in", hebrew: "להיכנס"},
    {english: "ghost", hebrew: "רוח רפאים"},
    {english: "giant", hebrew: "ענק"},
    {english: "grow tired/old/calm, etc.", hebrew: "להתעייף / להזדקן / להירגע"},
    {english: "hang about/around", hebrew: "להסתובב"},
    {english: "hang out", hebrew: "לבלות"},
    {english: "harbor", hebrew: "נמל"},
    {english: "heaven", hebrew: "גן עדן"},
    {english: "heel", hebrew: "עקב"},
    {english: "hell", hebrew: "גיהנום"},
    {english: "horror", hebrew: "אימה"},
    {english: "hunt", hebrew: "לצוד / ציד"},
    {english: "hurry up", hebrew: "להזדרז / למהר"},
    {english: "hut", hebrew: "צריף / בקתה"},
    {english: "immoral", hebrew: "לא מוסרי"},
    {english: "in tears", hebrew: "בדמעות"},
    {english: "initial", hebrew: "ראשוני / אות ראשונה"},
    {english: "insult", hebrew: "עלבון / להעליב"},
    {english: "insurance", hebrew: "ביטוח"},
    {english: "iron", hebrew: "לגהץ / ברזל"},
    {english: "jog", hebrew: "לרוץ קלות / ג'וגינג"},
    {english: "jump", hebrew: "לקפוץ"},
    {english: "jury", hebrew: "חבר מושבעים"},
    {english: "knit", hebrew: "לסרוג"},
    {english: "laser", hebrew: "לייזר"},
    {english: "lead", hebrew: "להוביל / עופרת"},
    {english: "learning", hebrew: "למידה"},
    {english: "lightning", hebrew: "ברק"},
    {english: "literary", hebrew: "ספרותי"},
    {english: "loaf", hebrew: "כיכר לחם"},
    {english: "loose", hebrew: "רפוי / משוחרר"},
    {english: "madam", hebrew: "גברת"},
    {english: "magnificent", hebrew: "נהדר / מפואר"},
    {english: "make", hebrew: "לעשות / ליצור"},
    {english: "marriage", hebrew: "נישואין"},
    {english: "mask", hebrew: "מסכה"},
    {english: "mate", hebrew: "חבר / בת זוג"},
    {english: "mess", hebrew: "בלגן"},
    {english: "mineral water", hebrew: "מים מינרליים"},
    {english: "mix up", hebrew: "לבלבל"},
    {english: "monster", hebrew: "מפלצת"},
    {english: "moral", hebrew: "מוסרי / מוסר השכל"},
    {english: "naked", hebrew: "עירום"},
    {english: "nasty", hebrew: "מגעיל / מרושע"},
    {english: "navy", hebrew: "חיל הים"},
    {english: "neat", hebrew: "מסודר / נקי"},
    {english: "next door", hebrew: "בשכנות / ליד"},
    {english: "not believe your eyes/ears", hebrew: "לא להאמין לעיניים / לאוזניים"},
    {english: "nut", hebrew: "אגוז / משוגע"},
    {english: "on a diet", hebrew: "בדיאטה"},
    {english: "on board", hebrew: "על הסיפון / על המטוס"},
    {english: "on display", hebrew: "בתצוגה"},
    {english: "on duty/off duty", hebrew: "בתפקיד / לא בתפקיד"},
    {english: "orchestra", hebrew: "תזמורת"},
    {english: "pack", hebrew: "לארוז / חבילה"},
    {english: "painful", hebrew: "כואב"},
    {english: "pale", hebrew: "חיוור"},
    {english: "passage", hebrew: "מעבר / קטע"},
    {english: "pavement", hebrew: "מדרכה"},
    {english: "peak", hebrew: "פסגה"},
    {english: "penalty", hebrew: "עונש / בעיטת עונשין"},
    {english: "pill", hebrew: "גלולה"},
    {english: "pin", hebrew: "סיכה"},
    {english: "pity", hebrew: "רחמים / חבל"},
    {english: "pray", hebrew: "להתפלל"},
    {english: "pregnant", hebrew: "בהריון"},
    {english: "priest", hebrew: "כומר"},
    {english: "propose", hebrew: "להציע (נישואין / רעיון)"},
    {english: "pump", hebrew: "לשאוב / משאבה"},
    {english: "queue", hebrew: "תור"},
    {english: "racket", hebrew: "מחבט / רעש"},
    {english: "rainbow", hebrew: "קשת בענן"},
    {english: "range", hebrew: "טווח / מגוון"},
    {english: "refund", hebrew: "החזר כספי"},
    {english: "regards", hebrew: "ברכות / דרישת שלום"},
    {english: "republic", hebrew: "רפובליקה"},
    {english: "resort", hebrew: "אתר נופש"},
    {english: "rob", hebrew: "לשדוד"},
    {english: "romantic", hebrew: "רומנטי"},
    {english: "rope", hebrew: "חבל"},
    {english: "rub out", hebrew: "למחוק"},
    {english: "rubber", hebrew: "גומי / מחק"},
    {english: "rubbish", hebrew: "אשפה / שטויות"},
    {english: "rude", hebrew: "גס רוח"},
    {english: "scandal", hebrew: "שערורייה"},
    {english: "scratch", hebrew: "לשרוט / שריטה"},
    {english: "sculpture", hebrew: "פסל / פיסול"},
    {english: "see off", hebrew: "להיפרד ממישהו (בנסיעה)"},
    {english: "selfish", hebrew: "אנוכי"},
    {english: "separate", hebrew: "נפרד / להפריד"},
    {english: "sex", hebrew: "מין"},
    {english: "shade", hebrew: "צל"},
    {english: "shake your head", hebrew: "לנענע בראש (לשלילה)"},
    {english: "shave", hebrew: "להתגלח"},
    {english: "shore", hebrew: "חוף"},
    {english: "show sb around", hebrew: "להראות למישהו מקום"},
    {english: "shut up", hebrew: "לשתוק"},
    {english: "sidewalk", hebrew: "מדרכה"},
    {english: "sigh", hebrew: "אנחה / להיאנח"},
    {english: "silk", hebrew: "משי"},
    {english: "sit up/stand up straight", hebrew: "לשבת / לעמוד ישר"},
    {english: "slave", hebrew: "עבד"},
    {english: "sleeve", hebrew: "שרוול"},
    {english: "sore", hebrew: "כואב / פצע"},
    {english: "split up", hebrew: "להיפרד"},
    {english: "sportsman", hebrew: "ספורטאי"},
    {english: "spot", hebrew: "כתם / מקום"},
    {english: "spy", hebrew: "מרגל / לרגל"},
    {english: "squeeze", hebrew: "לסחוט / לחבק בחוזקה"},
    {english: "stare", hebrew: "לבוהות"},
    {english: "stay over", hebrew: "לישון מחוץ לבית"},
    {english: "stay up", hebrew: "להישאר ער"},
    {english: "steep", hebrew: "תלול"},
    {english: "step back/forward/over", hebrew: "לצעוד אחורה / קדימה / מעל"},
    {english: "step on/in sth", hebrew: "לדרוך על / בתוך משהו"},
    {english: "stick", hebrew: "מקל / לדבוק"},
    {english: "strangely enough", hebrew: "מוזר אבל נכון"},
    {english: "stream", hebrew: "נחל / זרם"},
    {english: "stretch", hebrew: "למתוח"},
    {english: "strict", hebrew: "קפדן / נוקשה"},
    {english: "string", hebrew: "חוט / מיתר"},
    {english: "stripe", hebrew: "פס"},
    {english: "suit", hebrew: "חליפה / להתאים"},
    {english: "swear", hebrew: "להישבע / לקלל"},
    {english: "sweep", hebrew: "לטאטא"},
    {english: "sword", hebrew: "חרב"},
    {english: "tail", hebrew: "זנב"},
    {english: "take a risk", hebrew: "לקחת סיכון"},
    {english: "take sb out", hebrew: "להוציא מישהו (לבילוי)"},
    {english: "tap", hebrew: "ברז / להקיש"},
    {english: "temple", hebrew: "מקדש / רקה"},
    {english: "territory", hebrew: "טריטוריה / שטח"},
    {english: "terror", hebrew: "אימה / טרור"},
    {english: "tie up", hebrew: "לקשור"},
    {english: "tournament", hebrew: "טורניר"},
    {english: "track", hebrew: "מסלול / לעקוב"},
    {english: "tragedy", hebrew: "טרגדיה"},
    {english: "triangle", hebrew: "משולש"},
    {english: "tube", hebrew: "צינור / רכבת תחתית"},
    {english: "undressed", hebrew: "ללא בגדים / ערום"},
    {english: "unpack", hebrew: "לפרוק"},
    {english: "van", hebrew: "ואן / רכב מסחרי"},
    {english: "verse", hebrew: "בית (בשיר)"},
    {english: "weapon", hebrew: "נשק"},
    {english: "web", hebrew: "קורי עכביש / רשת"},
    {english: "wheat", hebrew: "חיטה"}
  ];

  const defaultList = {
    id: 'default',
    name: 'General Vocabulary',
    words: defaultWords.map(w => ({
      english: w.english,
      hebrew: w.hebrew,
      timesSeen: 0,
      timesCorrect: 0
    }))
  };

  appData.wordLists.push(defaultList);
}

// View Management
function showView(viewName) {
  document.querySelectorAll('.view').forEach(view => {
    view.classList.remove('active');
  });
  document.getElementById(viewName + '-view').classList.add('active');
  appData.currentView = viewName;
}

// Navigation
const app = {
  showHome: function() {
    showView('homepage');
    updateStats();
  },

  showWordLists: function() {
    showView('wordlists');
    renderWordLists();
  },

  showImport: function() {
    showView('import');
  },

  showQuizSetup: function() {
    showView('quiz-setup');
    renderQuizListSelector();
  },

  showListDetail: function(listId) {
    appData.currentListId = listId;
    showView('list-detail');
    renderListDetail(listId);
  },

  switchImportTab: function(tab) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.import-tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
    document.getElementById(tab + '-tab').classList.add('active');
  },

  parsePastedWords: function() {
    const text = document.getElementById('paste-input').value.trim();
    if (!text) {
      alert('Please paste some words first!');
      return;
    }

    const lines = text.split('\n').filter(line => line.trim());
    const words = [];

    for (let i = 0; i < lines.length - 1; i += 2) {
      const english = lines[i].trim();
      const hebrew = lines[i + 1].trim();
      if (english && hebrew) {
        words.push({ english, hebrew });
      }
    }

    if (words.length === 0) {
      alert('No valid word pairs found. Please check the format.');
      return;
    }

    appData.importBuffer = words;
    showImportPreview();
  },

  handleCSVUpload: function(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
      const text = e.target.result;
      const lines = text.split('\n').filter(line => line.trim());
      const words = [];

      for (let i = 0; i < lines.length; i++) {
        const parts = lines[i].split(',').map(p => p.trim().replace(/^["']|["']$/g, ''));
        if (parts.length >= 2 && parts[0] && parts[1]) {
          words.push({ english: parts[0], hebrew: parts[1] });
        }
      }

      if (words.length === 0) {
        alert('No valid word pairs found in CSV.');
        return;
      }

      appData.importBuffer = words;
      showImportPreview();
    };
    reader.readAsText(file);
  },

  handlePDFUpload: function(event) {
    const file = event.target.files[0];
    if (!file) return;

    alert('PDF import is simplified in this version. Please use copy-paste or CSV for best results.');
  },

  confirmImport: function() {
    const targetListId = document.getElementById('import-target-list').value;
    const list = appData.wordLists.find(l => l.id === targetListId);

    if (!list) return;

    appData.importBuffer.forEach(word => {
      list.words.push({
        english: word.english,
        hebrew: word.hebrew,
        timesSeen: 0,
        timesCorrect: 0
      });
    });

    appData.importBuffer = [];
    document.getElementById('import-preview').style.display = 'none';
    document.getElementById('paste-input').value = '';
    alert(`Successfully imported ${appData.importBuffer.length || 'words'} to ${list.name}!`);
    updateStats();
  },

  cancelImport: function() {
    appData.importBuffer = [];
    document.getElementById('import-preview').style.display = 'none';
  },

  showNewListDialog: function() {
    const name = prompt('Enter a name for the new list:');
    if (!name) return;

    const newList = {
      id: 'list-' + Date.now(),
      name: name,
      words: []
    };

    appData.wordLists.push(newList);
    renderWordLists();
    updateStats();
  },

  deleteList: function(listId) {
    if (listId === 'default') {
      alert('Cannot delete the default list!');
      return;
    }

    if (!confirm('Are you sure you want to delete this list?')) return;

    appData.wordLists = appData.wordLists.filter(l => l.id !== listId);
    renderWordLists();
    updateStats();
  },

  addWordToList: function() {
    const english = prompt('Enter English word/phrase:');
    if (!english) return;

    const hebrew = prompt('Enter Hebrew translation:');
    if (!hebrew) return;

    const list = appData.wordLists.find(l => l.id === appData.currentListId);
    if (!list) return;

    list.words.push({
      english: english.trim(),
      hebrew: hebrew.trim(),
      timesSeen: 0,
      timesCorrect: 0
    });

    renderListDetail(appData.currentListId);
    updateStats();
  },

  editWord: function(listId, wordIndex) {
    const list = appData.wordLists.find(l => l.id === listId);
    if (!list) return;

    const word = list.words[wordIndex];
    const english = prompt('Edit English word/phrase:', word.english);
    if (english === null) return;

    const hebrew = prompt('Edit Hebrew translation:', word.hebrew);
    if (hebrew === null) return;

    word.english = english.trim();
    word.hebrew = hebrew.trim();

    renderListDetail(listId);
  },

  deleteWord: function(listId, wordIndex) {
    if (!confirm('Delete this word?')) return;

    const list = appData.wordLists.find(l => l.id === listId);
    if (!list) return;

    list.words.splice(wordIndex, 1);
    renderListDetail(listId);
    updateStats();
  },

  filterWords: function() {
    const query = document.getElementById('word-search').value.toLowerCase();
    const list = appData.wordLists.find(l => l.id === appData.currentListId);
    if (!list) return;

    const filtered = list.words.filter(w => 
      w.english.toLowerCase().includes(query) || 
      w.hebrew.includes(query)
    );

    renderWordsTable(filtered, appData.currentListId);
  },

  startQuiz: function() {
    const selectedLists = Array.from(
      document.querySelectorAll('#quiz-lists-selector input:checked')
    ).map(cb => cb.value);

    if (selectedLists.length === 0) {
      alert('Please select at least one word list!');
      return;
    }

    const direction = document.querySelector('input[name="direction"]:checked').value;
    const mode = document.querySelector('input[name="mode"]:checked').value;
    const count = document.querySelector('input[name="count"]:checked').value;
    const shuffle = document.getElementById('shuffle-questions').checked;

    // Gather words from selected lists
    let allWords = [];
    selectedLists.forEach(listId => {
      const list = appData.wordLists.find(l => l.id === listId);
      if (list) {
        allWords = allWords.concat(list.words.map(w => ({ ...w, listId })));
      }
    });

    if (allWords.length === 0) {
      alert('Selected lists have no words!');
      return;
    }

    // Shuffle if needed
    if (shuffle) {
      allWords = shuffleArray(allWords);
    }

    // Limit count
    const numQuestions = count === 'all' ? allWords.length : Math.min(parseInt(count), allWords.length);
    allWords = allWords.slice(0, numQuestions);

    // Initialize quiz
    appData.currentQuiz = {
      words: allWords,
      direction: direction,
      mode: mode,
      currentIndex: 0,
      flipped: false,
      answers: [],
      missedWords: []
    };

    showView('quiz');
    renderQuizQuestion();
  },

  quitQuiz: function() {
    if (!confirm('Are you sure you want to quit the quiz?')) return;
    appData.currentQuiz = null;
    app.showHome();
  },

  flipCard: function() {
    appData.currentQuiz.flipped = true;
    renderQuizQuestion();
  },

  answerFlashcard: function(status) {
    const quiz = appData.currentQuiz;
    const currentWord = quiz.words[quiz.currentIndex];

    quiz.answers.push({
      word: currentWord,
      status: status
    });

    if (status === 'incorrect') {
      quiz.missedWords.push(currentWord);
    }

    // Update stats
    const list = appData.wordLists.find(l => l.id === currentWord.listId);
    if (list) {
      const word = list.words.find(w => w.english === currentWord.english);
      if (word) {
        word.timesSeen++;
        if (status === 'correct') {
          word.timesCorrect++;
        }
      }
    }

    quiz.currentIndex++;
    quiz.flipped = false;

    if (quiz.currentIndex >= quiz.words.length) {
      showQuizResults();
    } else {
      renderQuizQuestion();
    }
  },

  answerMultipleChoice: function(selectedAnswer) {
    const quiz = appData.currentQuiz;
    const currentWord = quiz.words[quiz.currentIndex];
    const isEnglish = quiz.direction === 'en-he' || (quiz.direction === 'both' && Math.random() > 0.5);
    const correctAnswer = isEnglish ? currentWord.hebrew : currentWord.english;
    const isCorrect = selectedAnswer === correctAnswer;

    // Show feedback
    document.querySelectorAll('.quiz-option').forEach(opt => {
      opt.style.pointerEvents = 'none';
      if (opt.textContent.trim() === correctAnswer) {
        opt.classList.add('option-correct');
      } else if (opt.textContent.trim() === selectedAnswer && !isCorrect) {
        opt.classList.add('option-incorrect');
      }
    });

    quiz.answers.push({
      word: currentWord,
      status: isCorrect ? 'correct' : 'incorrect'
    });

    if (!isCorrect) {
      quiz.missedWords.push(currentWord);
    }

    // Update stats
    const list = appData.wordLists.find(l => l.id === currentWord.listId);
    if (list) {
      const word = list.words.find(w => w.english === currentWord.english);
      if (word) {
        word.timesSeen++;
        if (isCorrect) word.timesCorrect++;
      }
    }

    setTimeout(() => {
      quiz.currentIndex++;
      if (quiz.currentIndex >= quiz.words.length) {
        showQuizResults();
      } else {
        renderQuizQuestion();
      }
    }, 1500);
  },

  checkTypedAnswer: function() {
    const quiz = appData.currentQuiz;
    const currentWord = quiz.words[quiz.currentIndex];
    const isEnglish = quiz.direction === 'en-he' || (quiz.direction === 'both' && Math.random() > 0.5);
    const correctAnswer = isEnglish ? currentWord.hebrew : currentWord.english;
    const userAnswer = document.getElementById('quiz-type-input').value.trim();

    const isCorrect = normalizeAnswer(userAnswer) === normalizeAnswer(correctAnswer);

    const feedback = document.getElementById('quiz-type-feedback');
    feedback.style.display = 'block';
    feedback.className = 'quiz-feedback ' + (isCorrect ? 'quiz-feedback-correct' : 'quiz-feedback-incorrect');
    feedback.textContent = isCorrect ? '✓ Correct!' : `✗ Incorrect. The answer is: ${correctAnswer}`;

    quiz.answers.push({
      word: currentWord,
      status: isCorrect ? 'correct' : 'incorrect'
    });

    if (!isCorrect) {
      quiz.missedWords.push(currentWord);
    }

    // Update stats
    const list = appData.wordLists.find(l => l.id === currentWord.listId);
    if (list) {
      const word = list.words.find(w => w.english === currentWord.english);
      if (word) {
        word.timesSeen++;
        if (isCorrect) word.timesCorrect++;
      }
    }

    document.getElementById('quiz-check-btn').style.display = 'none';
    document.getElementById('quiz-next-btn').style.display = 'inline-flex';
  },

  nextTypedQuestion: function() {
    const quiz = appData.currentQuiz;
    quiz.currentIndex++;

    if (quiz.currentIndex >= quiz.words.length) {
      showQuizResults();
    } else {
      renderQuizQuestion();
    }
  },

  reviewMissedWords: function() {
    const quiz = appData.currentQuiz;
    if (!quiz || quiz.missedWords.length === 0) {
      alert('No missed words to review!');
      return;
    }

    // Start a new quiz with only missed words
    appData.currentQuiz = {
      words: quiz.missedWords,
      direction: quiz.direction,
      mode: quiz.mode,
      currentIndex: 0,
      flipped: false,
      answers: [],
      missedWords: []
    };

    showView('quiz');
    renderQuizQuestion();
  },

  closeModal: function() {
    document.getElementById('modal-overlay').classList.remove('active');
    document.getElementById('modal-container').classList.remove('active');
  }
};

// Rendering Functions
function updateStats() {
  const totalWords = appData.wordLists.reduce((sum, list) => sum + list.words.length, 0);
  const wordsStudied = appData.wordLists.reduce((sum, list) => 
    sum + list.words.filter(w => w.timesSeen > 0).length, 0
  );

  document.getElementById('total-lists').textContent = appData.wordLists.length;
  document.getElementById('total-words').textContent = totalWords;
  document.getElementById('words-studied').textContent = wordsStudied;
}

function renderWordLists() {
  const container = document.getElementById('wordlists-container');
  container.innerHTML = '';

  appData.wordLists.forEach(list => {
    const card = document.createElement('div');
    card.className = 'wordlist-card';
    card.innerHTML = `
      <div class="wordlist-header">
        <div class="wordlist-name">${list.name}</div>
        <div class="wordlist-count">${list.words.length} words</div>
      </div>
      <div class="wordlist-actions">
        <button class="btn btn--primary btn--sm" onclick="app.showQuizSetup(); setTimeout(() => { document.querySelector('[value=\"${list.id}\"]').checked = true; }, 100)">
          Study
        </button>
        <button class="btn btn--secondary btn--sm" onclick="app.showListDetail('${list.id}')">
          View
        </button>
        ${list.id !== 'default' ? `
          <button class="btn btn--outline btn--sm" onclick="app.deleteList('${list.id}')">
            Delete
          </button>
        ` : ''}
      </div>
    `;
    container.appendChild(card);
  });
}

function showImportPreview() {
  const preview = document.getElementById('import-preview');
  preview.style.display = 'block';

  const select = document.getElementById('import-target-list');
  select.innerHTML = '';
  appData.wordLists.forEach(list => {
    const option = document.createElement('option');
    option.value = list.id;
    option.textContent = list.name;
    select.appendChild(option);
  });

  const wordsContainer = document.getElementById('preview-words');
  wordsContainer.innerHTML = '';
  appData.importBuffer.forEach(word => {
    const div = document.createElement('div');
    div.className = 'preview-word';
    div.innerHTML = `
      <span class="preview-word-english">${word.english}</span>
      <span class="preview-word-hebrew">${word.hebrew}</span>
    `;
    wordsContainer.appendChild(div);
  });
}

function renderQuizListSelector() {
  const container = document.getElementById('quiz-lists-selector');
  container.innerHTML = '';

  appData.wordLists.forEach(list => {
    const label = document.createElement('label');
    label.className = 'checkbox-label';
    label.innerHTML = `
      <input type="checkbox" value="${list.id}" ${list.id === 'default' ? 'checked' : ''}>
      <span>${list.name} (${list.words.length} words)</span>
    `;
    container.appendChild(label);
  });
}

function renderQuizQuestion() {
  const quiz = appData.currentQuiz;
  const currentWord = quiz.words[quiz.currentIndex];
  const progress = quiz.currentIndex + 1;
  const total = quiz.words.length;

  document.getElementById('quiz-progress').textContent = `${progress} / ${total}`;
  document.getElementById('quiz-progress-bar').style.width = `${(progress / total) * 100}%`;

  const content = document.getElementById('quiz-content');

  if (quiz.mode === 'flashcard') {
    renderFlashcard(content, currentWord, quiz);
  } else if (quiz.mode === 'multiple') {
    renderMultipleChoice(content, currentWord, quiz);
  } else if (quiz.mode === 'type') {
    renderTypeAnswer(content, currentWord, quiz);
  }
}

function renderFlashcard(container, word, quiz) {
  const isEnglish = quiz.direction === 'en-he' || (quiz.direction === 'both' && Math.random() > 0.5);
  const question = isEnglish ? word.english : word.hebrew;
  const answer = isEnglish ? word.hebrew : word.english;

  container.innerHTML = `
    <div class="flashcard ${quiz.flipped ? '' : ''}" onclick="${quiz.flipped ? '' : 'app.flipCard()'}">
      <div class="flashcard-question ${isEnglish ? '' : 'flashcard-hebrew'}">
        ${question}
      </div>
      ${quiz.flipped ? `
        <div class="flashcard-divider"></div>
        <div class="flashcard-answer ${!isEnglish ? '' : 'flashcard-hebrew'}">
          ${answer}
        </div>
      ` : `
        <div style="margin-top: 20px; color: var(--color-text-secondary); font-size: 14px;">
          Click to flip
        </div>
      `}
    </div>
    ${quiz.flipped ? `
      <div class="flashcard-feedback">
        <button class="btn btn-correct btn-feedback" onclick="app.answerFlashcard('correct')">
          ✓ I knew it
        </button>
        <button class="btn btn-learning btn-feedback" onclick="app.answerFlashcard('learning')">
          ~ I'm learning
        </button>
        <button class="btn btn-incorrect btn-feedback" onclick="app.answerFlashcard('incorrect')">
          ✗ I didn't know
        </button>
      </div>
    ` : ''}
  `;
}

function renderMultipleChoice(container, word, quiz) {
  const isEnglish = quiz.direction === 'en-he' || (quiz.direction === 'both' && Math.random() > 0.5);
  const question = isEnglish ? word.english : word.hebrew;
  const correctAnswer = isEnglish ? word.hebrew : word.english;

  // Get random wrong answers
  const allWords = [];
  appData.wordLists.forEach(list => {
    list.words.forEach(w => {
      const val = isEnglish ? w.hebrew : w.english;
      if (val !== correctAnswer) allWords.push(val);
    });
  });

  const wrongAnswers = shuffleArray(allWords).slice(0, 3);
  const options = shuffleArray([correctAnswer, ...wrongAnswers]);

  container.innerHTML = `
    <div class="quiz-question ${isEnglish ? '' : 'quiz-question-hebrew'}">
      ${question}
    </div>
    <div class="quiz-options">
      ${options.map(opt => `
        <button class="quiz-option ${!isEnglish ? 'quiz-option-hebrew' : ''}" onclick="app.answerMultipleChoice('${opt.replace(/'/g, "\\'")}')">${opt}</button>
      `).join('')}
    </div>
  `;
}

function renderTypeAnswer(container, word, quiz) {
  const isEnglish = quiz.direction === 'en-he' || (quiz.direction === 'both' && Math.random() > 0.5);
  const question = isEnglish ? word.english : word.hebrew;

  container.innerHTML = `
    <div class="quiz-question ${isEnglish ? '' : 'quiz-question-hebrew'}">
      ${question}
    </div>
    <input type="text" id="quiz-type-input" class="form-control quiz-input" placeholder="Type your answer..." ${!isEnglish ? 'dir="rtl"' : ''}>
    <div id="quiz-type-feedback" class="quiz-feedback" style="display: none;"></div>
    <button id="quiz-check-btn" class="btn btn--primary btn--lg" onclick="app.checkTypedAnswer()">Check Answer</button>
    <button id="quiz-next-btn" class="btn btn--primary btn--lg" onclick="app.nextTypedQuestion()" style="display: none;">Next Question</button>
  `;

  // Auto-focus input
  setTimeout(() => {
    document.getElementById('quiz-type-input').focus();
  }, 100);

  // Allow Enter key to submit
  document.getElementById('quiz-type-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      const checkBtn = document.getElementById('quiz-check-btn');
      const nextBtn = document.getElementById('quiz-next-btn');
      if (checkBtn.style.display !== 'none') {
        app.checkTypedAnswer();
      } else {
        app.nextTypedQuestion();
      }
    }
  });
}

function showQuizResults() {
  showView('results');

  const quiz = appData.currentQuiz;
  const correct = quiz.answers.filter(a => a.status === 'correct').length;
  const learning = quiz.answers.filter(a => a.status === 'learning').length;
  const incorrect = quiz.answers.filter(a => a.status === 'incorrect').length;
  const total = quiz.answers.length;
  const score = Math.round((correct / total) * 100);

  document.getElementById('final-score').textContent = score + '%';
  document.getElementById('correct-count').textContent = correct;
  document.getElementById('learning-count').textContent = learning;
  document.getElementById('incorrect-count').textContent = incorrect;

  const wordsContainer = document.getElementById('results-words');
  wordsContainer.innerHTML = '';
  quiz.answers.forEach(answer => {
    const div = document.createElement('div');
    div.className = 'result-word';
    div.innerHTML = `
      <div class="result-word-text">
        <strong>${answer.word.english}</strong> - <span class="word-hebrew">${answer.word.hebrew}</span>
      </div>
      <span class="result-word-status status-${answer.status}">
        ${answer.status === 'correct' ? '✓' : answer.status === 'learning' ? '~' : '✗'}
      </span>
    `;
    wordsContainer.appendChild(div);
  });

  appData.stats.totalStudied += quiz.words.length;
}

function renderListDetail(listId) {
  const list = appData.wordLists.find(l => l.id === listId);
  if (!list) return;

  document.getElementById('list-detail-title').textContent = list.name;
  renderWordsTable(list.words, listId);
}

function renderWordsTable(words, listId) {
  const container = document.getElementById('list-words-container');
  container.innerHTML = '';

  if (words.length === 0) {
    container.innerHTML = '<div style="padding: 40px; text-align: center; color: var(--color-text-secondary);">No words in this list yet. Add some!</div>';
    return;
  }

  words.forEach((word, index) => {
    const div = document.createElement('div');
    div.className = 'word-row';
    div.innerHTML = `
      <div class="word-english">${word.english}</div>
      <div class="word-hebrew">${word.hebrew}</div>
      <div class="word-actions">
        <button class="btn btn--outline btn--sm" onclick="app.editWord('${listId}', ${index})">
          Edit
        </button>
        <button class="btn btn--outline btn--sm" onclick="app.deleteWord('${listId}', ${index})">
          Delete
        </button>
      </div>
    `;
    container.appendChild(div);
  });
}

// Utility Functions
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function normalizeAnswer(text) {
  return text.toLowerCase().trim().replace(/[.,!?;:]/g, '');
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if (appData.currentView === 'quiz' && appData.currentQuiz) {
    const quiz = appData.currentQuiz;
    if (quiz.mode === 'flashcard' && !quiz.flipped && e.code === 'Space') {
      e.preventDefault();
      app.flipCard();
    }
  }
});

// Initialize app
window.addEventListener('DOMContentLoaded', () => {
  initializeDefaultList();
  updateStats();
  console.log('Quizler app initialized with', appData.wordLists[0].words.length, 'words');
});