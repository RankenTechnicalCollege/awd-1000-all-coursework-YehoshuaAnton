namespace Poker {
  public class PokerGame {
    static void Main(string[] args) {
      foreach (PokerCard card in PokerHand.Hand) {
				Console.WriteLine(card.ToString());
			}
		}
	}
}

// +--------------------------------------------------------------+
// |
// |														_____		_____  
// |														|    \ /     \ | /
// |														|____/ |     | |/
// |														|      |     | |\
// |														|      \_____/ | \
// |
// |
// |
// |
// |
// |
// |
// |