namespace Poker {
	// Primary contructor for the PokerDeck class which inherits from the PokerCard class and takes a suit, rank, and value (string, string, int)
	internal class PokerDeck(string suit, string rank, int value) : PokerCard(suit, rank, value) {
		public static Stack<PokerCard> Deck { get; private set; } = ShuffleDeck(CreateDeck(Suits, Ranks, Values));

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

		// Method to shuffle the deck using the Fisher-Yates algorithm
		public static Stack<PokerCard> ShuffleDeck(Stack<PokerCard> deck) {
			// Copy the Stack to an array
			PokerCard[] cards = [.. deck];
			// initialize a variable equal to cards.Length
			int n = cards.Length;
			// Create a new instance of the Random class
			Random random = new();
			// Loop through the deck and for each element, create an int j equal to a random number between i and n (exclusive)
			for (int i = 0; i < n - 1; i++) {
				int j = random.Next(i, n);
				(cards[j], cards[i]) = (cards[i], cards[j]);
			}
			// Empty the original stack and push the now shuffled array back in
			deck.Clear();
			foreach (PokerCard card in cards) {
				deck.Push(card);
			}
			return deck;
		}
	}
}