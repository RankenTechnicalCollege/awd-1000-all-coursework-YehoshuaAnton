"use strict";
/*    JavaScript 7th Edition
      Chapter 7
      Project 07-02

      Project to deal cards from a shuffled poker deck
      Author: Yehoshua Anton
      Date:   11/18/2026

      Filename: project07-02.js
*/

// THERE WERE NEWLINE CHARACTERS IN THE FORMATTING! EVERY INSTANCE OF "QUEEN" IS SPELLED WRONG! WHO WROTE THIS GARBAGE?!
const deckStr = `Ace of Hearts, King of Hearts, Queen of Hearts, Jack of Hearts, 10 of Hearts, 9 of Hearts, 8 of Hearts, 7 of Hearts, 6 of Hearts, 5 of Hearts, 4 of Hearts, 3 of Hearts, 2 of Hearts, Ace of Spades, King of Spades, Queen of Spades, Jack of Spades, 10 of Spades, 9 of Spades, 8 of Spades, 7 of Spades, 6 of Spades, 5 of Spades, 4 of Spades, 3 of Spades, 2 of Spades, Ace of Diamonds, King of Diamonds, Queen of Diamonds, Jack of Diamonds, 10 of Diamonds, 9 of Diamonds, 8 of Diamonds, 7 of Diamonds, 6 of Diamonds, 5 of Diamonds, 4 of Diamonds, 3 of Diamonds, 2 of Diamonds,  Ace of Clubs, King of Clubs, Queen of Clubs, Jack of Clubs, 10 of Clubs, 9 of Clubs, 8 of Clubs, 7 of Clubs, 6 of Clubs, 5 of Clubs, 4 of Clubs, 3 of Clubs, 2 of Clubs`;

const cards = document.querySelectorAll("div#hand span"),
      cardsLeft = document.getElementById("cardsLeft");
let deck = [];

document.getElementById("deal").onclick = () => {
      function newDeck() {
            // That isn't a mistake, right? You're supposed to keep the whitespace?
            //deck = deckStr.split(",");
            deck = deckStr.split(", ");
            deck.sort((a, b) => {
                  let rand = 0.5 - Math.random();
                  console.log(a, b, rand)
                  return rand;
            });
      }

      for (let i = 0; i < cards.length; i++) {
            if (deck.length === 0) {
                  newDeck();
            }
            console.log(deck)
            // Take the top card, not the bottom
            cards[i].textContent = deck.shift();
            //cards[i].textContent = deck.pop();
            cardsLeft.textContent = deck.length;
      }
}