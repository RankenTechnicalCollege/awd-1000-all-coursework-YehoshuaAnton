using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;

namespace Poker {
	internal class PokerDeck(string suit, string rank, int value) : PokerCard(suit, rank, value) {
		public static Stack<PokerCard> Deck { get; set; } = CreateDeck(Suits, Ranks, Values);

		// Method to loop through the arrays and return a 52 card deck
		public static Stack<PokerCard> CreateDeck(string[] suits, string[] ranks, int[] values) {
			Stack<PokerCard> deck = [];
			for (int i = 0; i < suits.Length; i++) {
				for (int j = 0; j < ranks.Length; j++) {
					deck.Push(new PokerCard(suits[i], ranks[j], values[j]));
				}
			}
			return deck;
		}

		// Method to shuffle the deck using the Fisher-Yates algorithm (.NET 8.0+) (Need to look into how exactly this works)
		public static void ShuffleDeck(Stack<PokerCard> deck) => Random.Shared.Shuffle(CollectionsMarshal.AsSpan(deck.ToList()));
	}
}
