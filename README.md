# Markov Chain: Vowels and Consonants

A small web page that reads a text file, works out how vowels and consonants follow each other, and then runs a **Markov chain** that imitates that pattern.

No installation, no libraries, no build step: just HTML, CSS and JavaScript.

![The state machine running: two states, V and C, with the probability of each move](docs/state-machine.png)

## What is a Markov chain?

A Markov chain is a system that moves from one **state** to another by chance, where the chance of the next state depends **only on the current one**.

Here there are two states: **V** (vowel) and **C** (consonant). If the current letter is a vowel, the next one is very likely to be a consonant. Knowing the current letter is all the chain needs.

### A short history

In the early 1900s the Russian mathematician **Pavel Nekrasov** argued that the law of large numbers needs events to be independent of each other. **Andrey Markov** showed that dependent events can follow it too. In 1913 he demonstrated his chains by counting 20,000 letters of Pushkin's novel *Eugene Onegin* by hand. He found far fewer vowel pairs than there would be if letters were independent.

Today the same idea appears in search ranking, text prediction, weather models and much more.

## What this project does

1. **Reads a text file** and keeps only the letters A–Z.
2. **Counts** vowels, consonants and every pair of neighbouring letters.
3. **Compares** the real pairs with what you would expect if letters were independent.
4. **Calculates** the four probabilities of the chain.
5. **Simulates** the chain, one random letter at a time, so you can watch its vowel share approach that of the text.

Vowels are **A, E, I, O, U**. **Y counts as a consonant.**

The first part of the page shows the counts and the comparison:

![Letter counts and a table comparing expected and actual letter pairs for Alice in Wonderland](docs/book-data.png)

## Run it

### Option 1: with a local server (loads the book automatically)

```bash
python3 -m http.server
```

Then open <http://localhost:8000> and press **Start**.

### Option 2: double-click `index.html`

Browsers do not let a page opened this way read files by itself, so a highlighted **Choose File** section appears at the top. Pick a text file, then press **Start**.

## Use your own text

Any plain `.txt` file with English letters works.

- **Double-click method:** choose your file when asked. Any text file is accepted, not only *Alice*. Reload the page to pick another.
- **Server method:** put your file in this folder and change `BOOK_FILE` in [`js/main.js`](js/main.js).

## How the probabilities are calculated

Using *Alice's Adventures in Wonderland* (107,635 letters, 38.5% vowels, 61.5% consonants):

| Move | Formula | Result |
|---|---|---|
| Vowel → vowel | share of vowel-vowel pairs ÷ share of vowels = 6.2% ÷ 38.5% | **0.16** |
| Vowel → consonant | 1 − 0.16 | **0.84** |
| Consonant → consonant | share of consonant-consonant pairs ÷ share of consonants = 29.1% ÷ 61.5% | **0.47** |
| Consonant → vowel | 1 − 0.47 | **0.53** |

If letters were independent, a vowel would follow a vowel 38.5% of the time. In the book it happens only about 16% of the time, so letters clearly depend on each other.

### How the simulation works

It starts at a vowel. At each step it draws a random number from 0.00 to 0.99:

- **At a vowel:** below 0.16 gives another vowel, otherwise a consonant.
- **At a consonant:** below 0.53 gives a vowel, otherwise another consonant.

The arrow taken blinks green. The first few dozen results swing widely; after a few thousand they settle close to the share found in the text. Use the **Delay** slider to speed it up or slow it down.

## Project layout

| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `styles.css` | Appearance |
| `js/main.js` | Reads the text and calculates the statistics |
| `js/simulation.js` | The Markov state machine |
| `js/controls.js` | Start, Stop and Delay controls |
| `js/ui.js` | Writes results to the page |

## References

- Veritasium, [The Strange Math That Predicts (Almost) Anything](https://www.youtube.com/watch?v=KZeIEiBrT_w) (video that inspired this project)
- Brian Hayes, [First Links in the Markov Chain](https://www.americanscientist.org/sites/americanscientist.org/files/201321152149545-2013-03Hayes.pdf), *American Scientist*, 2013
- A. A. Markov (1913), [An Example of Statistical Investigation of the Text *Eugene Onegin*](https://doi.org/10.1017/S0269889706001074), English translation in *Science in Context*, 2006
- Wikipedia: [Markov chain](https://en.wikipedia.org/wiki/Markov_chain), [Andrey Markov](https://en.wikipedia.org/wiki/Andrey_Markov), [Pavel Nekrasov](https://en.wikipedia.org/wiki/Pavel_Nekrasov)
- Sample text: [*Alice's Adventures in Wonderland*](https://www.gutenberg.org/ebooks/11) by Lewis Carroll, Project Gutenberg
