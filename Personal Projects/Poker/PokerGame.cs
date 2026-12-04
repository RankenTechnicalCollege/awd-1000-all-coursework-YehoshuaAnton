namespace Poker {
  public class PokerGame {
    static void Main(string[] args) {
			PokerDeck.ShuffleDeck(PokerDeck.Deck);
      foreach (PokerCard card in PokerDeck.Deck) {
				Console.WriteLine(card.ToString());
			}
		}
	}
}