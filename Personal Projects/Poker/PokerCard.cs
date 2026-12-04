using System.Text;

namespace Poker {
	internal class PokerCard (string suit, string rank, int value) {
		public string Suit { get; init; } = suit;
		public string Rank { get; init; } = rank;
		public int Value { get; init; } = value;

		//public static readonly string[] Suits = ["Spades", "Hearts", "Clubs", "Diamonds"];
		//public static readonly string[] Ranks = ["Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Jack", "Queen", "King", "Ace"];
		//public static readonly int[] Values = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];

		protected static readonly string[] Suits = ["Spades", "Hearts", "Clubs", "Diamonds"];
		protected static readonly string[] Ranks = ["Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Jack", "Queen", "King", "Ace"];
		protected static readonly int[] Values = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
		public override string ToString() {
			StringBuilder cardTemplate = new();
			cardTemplate.AppendLine($"+--------+");
			cardTemplate.AppendLine($"|        |");
			switch (Rank) {
				case "Two":
				case "Six":
				case "Ten":
				case "Ace":
					cardTemplate.AppendLine($"|  {Rank}   |");
					break;
				case "Four":
				case "Five":
				case "Nine":
				case "Jack":
				case "King":
					cardTemplate.AppendLine($"|  {Rank}  |");
					break;
				case "Three":
				case "Seven":
				case "Eight":
				case "Queen":
					cardTemplate.AppendLine($"| {Rank}  |");
					break;
			}
			cardTemplate.AppendLine($"|        |");
			cardTemplate.AppendLine($"|   of   |");
			cardTemplate.AppendLine($"|        |");
			switch (Suit) {
				case "Clubs":
					cardTemplate.AppendLine($"| {Suit}  |");
					break;
				case "Spades":
				case "Hearts":
					cardTemplate.AppendLine($"| {Suit} |");
					break;
				case "Diamonds":
					cardTemplate.AppendLine($"|{Suit}|");
					break;
			}
			cardTemplate.AppendLine($"|        |");
			cardTemplate.AppendLine("+--------+");
			return cardTemplate.ToString();
		}
	}
}
