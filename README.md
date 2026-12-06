# Word Games

Free, ad-free word games to improve your English. It's plain HTML, CSS and JavaScript, with no build step, no trackers and no ads.

- **Wordle**: guess the hidden 3- to 7-letter word (daily, 100 levels per length, or unlimited practice)
- **Word Scramble**: unscramble a word using its meaning as a clue. Easy and Medium use everyday words; Hard uses GRE words with 2 extra letters mixed in; Expert uses advanced GRE words with 3 extra letters and 60 seconds a word
- **Vocab Quiz**: meanings, look-alike words, fill-in-the-blank sentences and synonyms, at Everyday, GRE (5 choices) and Advanced levels; missed words come back for review
- **Word Ladder**: change one letter at a time to turn one word into another (3, 4 or 5 letters). Ladders run from 4 to 15 steps, and the harder ones need detours. Every par is the true shortest route through everyday words.

All games share a points system: earn points by solving puzzles, spend them on hints, and rise through 10 ranks. Wordle also has 100 levels from easy to hard.

## The Reference Desk (`/study/`)
- **GRE Words**: about 4,000 GRE words: a core list of about 2,000 that comes first, then an advanced list of about 2,000 more. Each word has a meaning, an example and synonyms.
  - **Today**: a daily plan teaches new words and brings old ones back after 1, 3, 7, 14, 30 and 60 days. Some reviews show the meaning and ask for the word. You can write your own sentence for each word. Each day it also finds a few related words online ([Datamuse](https://www.datamuse.com/api/)) that you can add to the plan.
  - **Browse**: a searchable list of every word. Tick a word you already know; it goes into your record and comes back after two weeks as a check.
  - **Flashcards** and **Quiz**: the quiz includes typed answers.
  - **Record**: words learned, how many you still remember, an activity calendar, the words slipping away, and a day-by-day history of what you learned. You can also save a backup file here and restore it on another device.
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
- GRE words: add `["word","noun|verb|adj","meaning","example",["synonym",...]]` to `study/gre-words.js` (add a sixth item, `2`, for the advanced list)
- Vocabulary: add `["word","pos","meaning","example sentence"]` to `js/vocab.js`
