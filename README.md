# Word Games

Free, ad-free word games to improve your English. It's plain HTML, CSS and JavaScript, with no build step, no trackers and no ads.

- **Wordle**: guess the 5-letter word in 6 tries (daily, 100 levels, or unlimited practice)
- **Word Scramble**: unscramble a word using its meaning as a clue
- **Vocab Quiz**: match words and meanings, with example sentences
- **Word Ladder**: change one letter at a time to turn one word into another (100 levels)

All games share a points system: earn points by solving puzzles, spend them on hints, and rise through 10 ranks. Wordle also has 100 levels from easy to hard.

Progress and stats are saved in your browser's localStorage.

## Host it on GitHub Pages
1. Create a new public repository on GitHub (for example, `word-games`).
2. Upload these files to it, or push them with git.
3. In the repository, go to **Settings → Pages → Build and deployment**, then choose **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
4. After about a minute the site is live at `https://<your-username>.github.io/word-games/`.

## Add more words
- Wordle answers: `ANSWERS` in `js/wordle-words.js`
- Vocabulary: add `["word","pos","meaning","example sentence"]` to `js/vocab.js`
