# Project 5 - *Trivia Game*

Submitted by: **Kamryn Tate**

**Trivia** is an app that deploys random trivia for users to play

## Play it in your browser

**▶ https://kamrynt.github.io/TriviaGame/** (served by GitHub Pages from `docs/`)

The web version is a plain HTML/CSS/JS port of the SwiftUI app, with no build step. It keeps the same flow as `TriviaManager.swift` (fetch from the Open Trivia Database, pick an answer, see it marked, next, final score, play again) and adds the two features this README lists as unfinished: the options screen (number, category, difficulty and type of questions) and a countdown timer that auto-submits. If the Open Trivia Database can't be reached, it falls back to a built-in deck in `docs/questions.js`. Keyboard: 1–4 to answer, Enter for next.

To run it locally: `python3 -m http.server --directory docs` and open http://localhost:8000.

Time spent: **5** hours spent in total

## Required Features

The following **required** functionality is completed:

- [ ] App launches to an Options screen where user can modify the types of questions presented when the game starts. Users should be able to choose:
  - [ ] Number of questions
  - [ ] Category of questions
  - [ ] Difficulty of questions
  - [ ] Type of questions (Multiple Choice or True False)
- [X] User can tap a button to start trivia game, this presents questions and answers in a List or Card view.
  - Hint: For Card view visit your FlashCard app. List view is an equivalent to UITableView in UIKit. Much easier to use!
- [X] Selected choices are marked as user taps their choice (but answered is not presented yet!)
- [X] User can submit choices and is presented with a score on trivia game
 
The following **optional** features are implemented:

- [X] User has answer marked as correct or incorrect after submitting choices (alongside their score).
- [ ] Implement a timer that puts pressure on the user! Choose any time that works and auto submit choices after the timer expires. 

The following **additional** features are implemented:

- [X] Progress Bar
- [X] Start Screen
- [X] Accumulation of how many questions out of 10 are left

## Video Walkthrough

https://www.loom.com/share/bfdc3775111c4df0a1cc05d1bf5653fd?sid=967e3325-d1d0-44a6-97db-2ad3515fb2f7

## Notes

The options screen 

## License

    Copyright [2025] [Kamryn Tate]

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
