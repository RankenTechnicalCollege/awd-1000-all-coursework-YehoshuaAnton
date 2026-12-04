namespace Poker {
  public class PokerGame {
    static void Main(string[] args) {
			List<PokerCard> deck = PokerDeck.CreateDeck(PokerCard.Suits, PokerCard.Ranks, PokerCard.Values);
			PokerDeck.ShuffleDeck(deck);
      foreach (PokerCard card in deck) {
				Console.WriteLine(card.ToString());
			}
		}
	}
}