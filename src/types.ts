/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  text: string;
  options: Option[];
  correctAnswerId: string;
  explanation: string;
}

export const QUIZ_QUESTIONS: Question[] = [
  {
    id: "q1",
    text: "I ___ visit my grandparents next weekend.",
    options: [
      { id: "a", text: "am going to" },
      { id: "b", text: "is going to" },
      { id: "c", text: "are going to" },
      { id: "d", text: "going to" }
    ],
    correctAnswerId: "a",
    explanation: "Use 'am' with 'I' for 'be going to'."
  },
  {
    id: "q2",
    text: "Look at those black clouds! It ___ rain.",
    options: [
      { id: "a", text: "is going to" },
      { id: "b", text: "am going to" },
      { id: "c", text: "goes to" },
      { id: "d", text: "will to" }
    ],
    correctAnswerId: "a",
    explanation: "We use 'be going to' for predictions when we have clear evidence in the present (the clouds)."
  },
  {
    id: "q3",
    text: "___ you going to buy a new car?",
    options: [
      { id: "a", text: "Is" },
      { id: "b", text: "Are" },
      { id: "c", text: "Am" },
      { id: "d", text: "Do" }
    ],
    correctAnswerId: "b",
    explanation: "The question form for 'you' uses 'Are'."
  },
  {
    id: "q4",
    text: "She ___ stay at a hotel; she's staying with friends.",
    options: [
      { id: "a", text: "isn't going to" },
      { id: "b", text: "not going to" },
      { id: "c", text: "am not going to" },
      { id: "d", text: "aren't going to" }
    ],
    correctAnswerId: "a",
    explanation: "The negative form for 'she' is 'is not (isn't) going to'."
  },
  {
    id: "q5",
    text: "What ___ they going to do after school?",
    options: [
      { id: "a", text: "is" },
      { id: "b", text: "am" },
      { id: "c", text: "are" },
      { id: "d", text: "do" }
    ],
    correctAnswerId: "c",
    explanation: "Wh- questions follow the pattern: Wh- + be + subject + going to."
  },
  {
    id: "q6",
    text: "We ___ have a big party for his birthday.",
    options: [
      { id: "a", text: "are going to" },
      { id: "b", text: "is going to" },
      { id: "c", text: "am going to" },
      { id: "d", text: "going to" }
    ],
    correctAnswerId: "a",
    explanation: "Use 'are' with 'we'."
  },
  {
    id: "q7",
    text: "I'm sorry, I ___ study tonight. I have to work.",
    options: [
      { id: "a", text: "am not going to" },
      { id: "b", text: "isn't going to" },
      { id: "c", text: "not go to" },
      { id: "d", text: "don't going to" }
    ],
    correctAnswerId: "a",
    explanation: "Negative form for 'I' is 'am not going to'."
  },
  {
    id: "q8",
    text: "The man is running fast. He ___ catch the bus.",
    options: [
      { id: "a", text: "is going to" },
      { id: "b", text: "goes to" },
      { id: "c", text: "is go to" },
      { id: "d", text: "will catch" }
    ],
    correctAnswerId: "a",
    explanation: "Another prediction based on evidence."
  },
  {
    id: "q9",
    text: "Where ___ he going to live in London?",
    options: [
      { id: "a", text: "is" },
      { id: "b", text: "are" },
      { id: "c", text: "am" },
      { id: "d", text: "does" }
    ],
    correctAnswerId: "a",
    explanation: "Use 'is' for 'he'."
  },
  {
    id: "q10",
    text: "They ___ travel to Italy this summer because they don't have enough money.",
    options: [
      { id: "a", text: "aren't going to" },
      { id: "b", text: "isn't going to" },
      { id: "c", text: "not going to" },
      { id: "d", text: "am not going to" }
    ],
    correctAnswerId: "a",
    explanation: "Negative form for 'they' is 'are not (aren't) going to'."
  }
];
