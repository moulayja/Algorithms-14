# NHIE School

A daily-lesson study app for the National Home Inspector Examination, following
the two NHIE manuals (Volume 1 and Volume 2) chapter by chapter.

Each lesson: read the plain-words teaching, answer recall cards, then pass a
check quiz (80%). Passed lessons feed a spaced daily warm-up. A practice bank
and a timed exam simulator cover every chapter.

- `src/lessons/*.js` – lessons, one file per chapter, in book order.
- `src/extra/*.js` – extra questions for each lesson, so every lesson fact is tested. All questions come from Volumes 1 and 2.
- `src/app.js`, `src/styles.css`, `src/core.js` – the app.
- `tools/build.js` – bundles everything into `dist/nhie-trainer.html`.

```
node tools/build.js
```

## Teacher

A Teacher tab is a chat tutor. It asks Claude through the artifact's `sample` capability, so it only works when the page is opened in Claude by a signed-in user. Each question is sent with the matching lesson notes from `src/lessons`. Answers come back in plain words and can include a labeled SVG diagram, which is cleaned before it is shown. Lessons also have "Explain it simpler", "Draw me a picture" and "Read it to me" (text to speech) buttons, and a missed quiz question has an "Ask the teacher why" button. The code is in `src/teacher.js`; the build script inserts it into `app.js`.

## Watch this lesson

Every lesson page has **Watch this lesson** (`src/watch.js`, route `#watch/<chapter>/<lesson>`). It plays the lesson like a short video: one slide per lesson line, with a picture of the part, the fact in large type and a small house map lighting up where that part is. With the voice available, each slide is read aloud and the next one starts when the voice finishes; otherwise slides move on after the time it takes to read them (speed 0.75× to 1.5×). Controls: play/pause (Space), previous/next (← →), voice on/off, close (Esc). The last slide leads straight to the lesson test.

Lesson diagrams live in `src/pics/` (drawn with the small 3D kit in `src/pics/_kit.js`). Each lesson section has a labeled diagram, registered as `PIC(chapter, lessonIndex, sectionTitle, draw)`. While a slide plays, only the labels whose words appear in that slide stay on screen, and the view zooms onto them, so each slide gets its own shot. A slide that needs a different drawing has its own, registered as `PIC(chapter, lessonIndex, "Section title|n", draw)` (n = the fact number in that section; see `*-slides.js`). "Remember" slides use the lesson diagram that matches them best. Sections without a diagram yet fall back to a simple icon. Every chapter has them except Professional Responsibilities (law), which has no diagrams.

## Teach it back

On every lesson page, **Teach it back** asks you to explain the lesson in your own words, from memory. Type it, tap **Talk** (where the browser allows the microphone), or use your phone keyboard's microphone. The teacher compares what you said with that lesson's notes only, then shows:

- a score: how many of the lesson's key points you said
- what you got right, what you missed and anything you got wrong
- a short model explanation to read before you try again

Your best score for each lesson is kept in this browser and shown on the lesson page. Like the teacher, this needs the page to be open inside Claude.

## Trap trainer

The NHIE often tests how carefully you read, not only what you know. The trainer drills five tricks:

- **NOT / EXCEPT**: three choices are true and you need the false one
- **MOST / FIRST / BEST**: more than one choice is partly right
- **Inspector's job**: choices where the inspector repairs, calculates or guarantees go beyond the job
- **Close numbers**: every choice is a real number from the same chapter
- **Look-alike terms**: every choice is a real fact from the same lesson

Where it appears:

- **Practice**: start 20 mixed trap questions, or drill one trap type. The first 10 questions name the trap; the last 10 make you spot it yourself. The mix leans toward the traps that catch you most. A checkbox underlines key words (NOT, FIRST, MOST…) in all practice questions.
- **After any wrong practice answer**: a line names the trap and how to beat it.
- **Progress**: "Your traps" ranks the tricks by how often they catch you, counting every practice question and exam you answer. Tap one to drill it.
- **Today**: your biggest trap and the tip for beating it.

Generated trap questions use only facts already in the lessons: other numbers from the same chapter, other terms from the same lesson, or two facts with their descriptions swapped.

## Focus mode

If `src/private/scores.js` exists (it is git-ignored, so personal score data never reaches the public repo), the build includes it as `window.NHIE_SCORES`: one entry per exam attempt with the 19 exam-area percentages from the score report. The app then ranks chapters (top priority: an area under 60% on the last exam or on the weighted average; next: under 70%), puts top-priority lessons first in Today's class, weights the smart session toward weak chapters, adds a Focus session (about 70% top priority, 30% next), marks Focus chapters on the Study page, and shows the score history on the Progress page. Focus can be turned off from Today.
