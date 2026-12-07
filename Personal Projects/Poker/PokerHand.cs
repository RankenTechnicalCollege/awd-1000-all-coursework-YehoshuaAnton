namespace Poker {
	internal class PokerHand {
		public static List<PokerCard> Hand { get; set; } = DrawCards(PokerDeck.Deck, 5);
		public static List<PokerCard> DrawCards(Stack<PokerCard> deck, int handSize) {
			List<PokerCard> hand = [];
			for (int i = 0; i < handSize; i++) {
				hand.Add(deck.Pop());
			}
			return hand;
		}
	}
}
