namespace Poker {
  internal class PokerGame {
    static void Main(string[] args) {
			PokerDeck.CreateDeck(PokerDeck.deck, PokerDeck.Suits, PokerDeck.Ranks, PokerDeck.Values);
			PokerDeck.ShuffleDeck(PokerDeck.deck);
      foreach (PokerCard card in PokerDeck.deck) {
				Console.WriteLine($"{card.Rank} of {card.Suit}");
			}
		}
	}
}