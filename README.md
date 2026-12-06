# Word Games

Free, ad-free word games to improve your English. It's plain HTML, CSS and JavaScript, with no build step, no trackers and no ads.

- **Wordle**: guess the hidden 3- to 7-letter word (daily, 100 levels per length, or unlimited practice)
- **Word Scramble**: unscramble a word using its meaning as a clue (Easy, Medium or Hard)
- **Vocab Quiz**: match words and meanings, with example sentences; missed words come back for review
- **Word Ladder**: change one letter at a time to turn one word into another (3, 4 or 5 letters, 100 levels each)

All games share a points system: earn points by solving puzzles, spend them on hints, and rise through 10 ranks. Wordle also has 100 levels from easy to hard.

## The Reference Desk (`/study/`)
- **GRE Words**: about 2,000 GRE words with meanings, examples and synonyms. A daily plan teaches new words and brings old ones back after 1, 3, 7, 14, 30 and 60 days. There are also flashcards, quizzes and a searchable list.
- **Speaking**: 460 phrases, including stronger everyday words, linking phrases, phrasal verbs, idioms, collocations, and interview and workplace English. Each one can be read aloud.
- **Dictionary**: look up any word through the free [dictionaryapi.dev](https://dictionaryapi.dev) service, save the words you want to keep, or add them to your GRE daily plan.

Progress and stats are saved in your browser's localStorage.

## Host it on GitHub Pages
1. Create a new public repository on GitHub (for example, `word-games`).
2. Upload these files to it, or push them with git.
3. In the repository, go to **Settings → Pages → Build and deployment**, then choose **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
4. After about a minute the site is live at `https://<your-username>.github.io/word-games/`.

## Add more words
- Wordle answers: `answers` in `js/words/w3.js` … `js/words/w7.js`
- GRE words: add `["word","noun|verb|adj","meaning","example",["synonym",...]]` to `study/gre-words.js`
- Vocabulary: add `["word","pos","meaning","example sentence"]` to `js/vocab.js`
