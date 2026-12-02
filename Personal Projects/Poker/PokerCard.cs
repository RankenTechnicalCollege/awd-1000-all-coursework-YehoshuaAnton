using System.Text;

namespace Poker {
	internal class PokerCard {
		public string Suit { get; init; }
		public string Rank { get; init; }
		public int Value { get; init; }

		public PokerCard(string suit, string rank, int value) {
			Suit = suit;
			Rank = rank;
			Value = value;
		}

		protected static readonly string[] Suits = ["Spades", "Hearts", "Clubs", "Diamonds"];
		protected static readonly string[] Ranks = ["Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Jack", "Queen", "King", "Ace"];
		protected static readonly int[] Values = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
		public override string ToString() {
			StringBuilder cardTemplate = new();
			cardTemplate.AppendLine($"+--------+");
			cardTemplate.AppendLine($"|        |");
			cardTemplate.AppendLine($"|  {Suit}  |");
			cardTemplate.AppendLine($"|        |");
			cardTemplate.AppendLine($"|   of   |");
			cardTemplate.AppendLine($"|        |");
			cardTemplate.AppendLine($"|{Rank}|");
			cardTemplate.AppendLine($"|        |");
			cardTemplate.AppendLine("+--------+");
			return cardTemplate.ToString();
		}
	}
}
