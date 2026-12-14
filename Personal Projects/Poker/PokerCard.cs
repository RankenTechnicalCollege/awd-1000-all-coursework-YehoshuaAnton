using System.Text;

namespace Poker {
	// Primary constructor for the PokerCard class that takes a suit, rank, and, value (string, string, int)
	internal class PokerCard(string suit, string rank, int value) {
		public string Suit { get; init; } = suit;
		public string Rank { get; init; } = rank;
		public int Value { get; init; } = value;

		// Protected arrays for the suits, ranks, and values of the cards (Tuple maybe? Or turn Ranks and Values into a Dictionary, with key being Ranks and value being Values?)

		protected static readonly string[] Suits = ["Spades", "Hearts", "Clubs", "Diamonds"];
		protected static readonly string[] Ranks = ["Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Jack", "Queen", "King", "Ace"];
		protected static readonly int[] Values = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];

		// PokerCard.ToString override
		public override string ToString() {
			StringBuilder cardTemplate = new();
			cardTemplate.AppendLine("+--------+");
			cardTemplate.AppendLine("|        |");
			switch (Rank) {
				case "Two":
				case "Six":
				case "Ten":
				case "Ace":
					cardTemplate.AppendLine($"|  {Rank}   |");                  // Create a StringBuilder to override PokerCard's ToString method to make a visual "card"
					break;                                                      //
				case "Four":                                                  // +--------+
				case "Five":                                                  // |        |
				case "Nine":                                                  // | {Rank} |
				case "Jack":                                                  // |        |
				case "King":                                                  // |   of   |
					cardTemplate.AppendLine($"|  {Rank}  |");                   // |        |
					break;                                                      // | {Suit} |
				case "Three":                                                 // |        |
				case "Seven":                                                 // +--------+
				case "Eight":                                                 //
				case "Queen":                                                 // Problem is, all cards now show on new lines
					cardTemplate.AppendLine($"| {Rank}  |");                    // Looking for something like this:
					break;                                                      //
			}                                                               // +--------+ +--------+ +--------+ +--------+ +--------+
			cardTemplate.AppendLine("|        |");                          // |        | |        | |        | |        | |        |
			cardTemplate.AppendLine("|   of   |");                          // | {Rank} | | {Rank} | | {Rank} | | {Rank} | | {Rank} |
			cardTemplate.AppendLine("|        |");                          // |        | |        | |        | |        | |        |
			switch (Suit) {                                                 // |   of   | |   of   | |   of   | |   of   | |   of   |
				case "Clubs":                                                 // |        | |        | |        | |        | |        |
					cardTemplate.AppendLine($"| {Suit}  |");                    // | {Suit} | | {Suit} | | {Suit} | | {Suit} | | {Suit} |
					break;                                                      // |        | |        | |        | |        | |        |
				case "Spades":                                                // +--------+ +--------+ +--------+ +--------+ +--------+
				case "Hearts":
					cardTemplate.AppendLine($"| {Suit} |");
					break;
				case "Diamonds":
					cardTemplate.AppendLine($"|{Suit}|");
					break;
			}
			cardTemplate.AppendLine("|        |");
			cardTemplate.AppendLine("+--------+");
			return cardTemplate.ToString();
		}
	}
}