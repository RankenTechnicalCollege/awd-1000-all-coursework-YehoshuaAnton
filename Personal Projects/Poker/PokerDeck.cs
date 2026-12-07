namespace Poker {
	// Primary contructor for the PokerDeck class which inherits from the PokerCard class and takes a suit, rank, and value (string, string, int)
	internal class PokerDeck(string suit, string rank, int value) : PokerCard(suit, rank, value) {
		public static Stack<PokerCard> Deck { get; private set; } = CreateDeck(Suits, Ranks, Values);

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
			// Initalize a variable equal to deck.Count
			int n = deck.Count;
			// Create a new instance of the Random class
			Random random = new();
			// Loop through the deck and for each element, create an int j equal to a raandom number between i and n (exclusive)
			for (int i = 0; i < n - 1; i++) {
				int j = random.Next(i, n);
				// If the random number does not equal the current index, switch the positions of the current index and the index of the random number
				if (j != i) {
					//(deck.ToArray()[j], deck.ToArray()[i]) = (deck.ToArray()[i], deck.ToArray()[j]);
					PokerCard indexI = deck.ElementAt(i);
					PokerCard indexJ = deck.ElementAt(j);
					PokerCard temp = indexI;
					indexI = indexJ;
					indexJ = temp;
				}
			}
			// Return the now shuffled deck
			return deck;
		}
	}
}

/*/// <summary>
///   Performs an in-place shuffle of a span.
/// </summary>
/// <param name="values">The span to shuffle.</param>
/// <typeparam name="T">The type of span.</typeparam>
/// <remarks>
///   This method uses <see cref="Next(int, int)" /> to choose values for shuffling.
///   This method is an O(n) operation.
/// </remarks>
public void Shuffle<T>(Span<T> values) {
	int n = values.Length;

	for (int i = 0; i < n - 1; i++) {
		int j = Next(i, n);

		if (j != i) {
			T temp = values[i];
			values[i] = values[j];
			values[j] = temp;
		}
	}
}*/