using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;

namespace Poker {
	internal class PokerDeck : PokerCard{
		public static List<PokerCard> Deck { get; set; }

		public PokerDeck(List<PokerCard> deck, string suit, string rank, int value) : base(suit, rank, value) {
			Deck = deck;
			CreateDeck(Suits, Ranks, Values);
		}

		// Method to loop through the arrays and return a 52 card deck
		public static List<PokerCard> CreateDeck(string[] suits, string[] ranks, int[] values) {
			List<PokerCard> deck = [];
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
