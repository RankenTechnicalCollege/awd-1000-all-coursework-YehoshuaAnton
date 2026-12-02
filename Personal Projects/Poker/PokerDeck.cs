using System.Runtime.InteropServices;

namespace Poker {
	internal class PokerDeck(string suit, string rank, int value) : PokerCard(suit, rank, value){
		public static List<PokerCard> deck = [];

		// Method to loop through the arrays and create a 52 card deck
		public static List<PokerCard> CreateDeck(List<PokerCard> deck, string[] suits, string[] ranks, int[] values) {
			for (int i = 0; i < suits.Length; i++) {
				for (int j = 0; j < ranks.Length; j++) {
					deck.Add(new PokerCard(suits[i], ranks[j], values[j]));
				}
			}
			return deck;
		}

		// Method to shuffle the deck using the Fisher-Yates algorithm (.NET 8.0+) (Need to look into how exactly this works)
		public static void ShuffleDeck(List<PokerCard> deck) => Random.Shared.Shuffle(CollectionsMarshal.AsSpan(deck));
	}
}
