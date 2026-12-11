(() => {
  const upvoteButton = document.getElementById("upvote-button"),
    downvoteButton = document.getElementById("downvote-button"),
    upvoteBox = document.getElementById("upvotes"),
    downvotesBox = document.getElementById("downvotes"),
    totalBox = document.getElementById("total-votes");
  let upvoteCount = 0,
    downvoteCount = 0,
    totalCount = 0;
  upvoteBox.textContent = upvoteCount;
  downvotesBox.textContent = downvoteCount;
  totalBox.textContent = totalCount;

  upvoteButton.addEventListener("click", e => {
    e.preventDefault();
    upvoteBox.textContent = ++upvoteCount;
    calculateTotalVotes(upvoteCount, downvoteCount);
  });
  downvoteButton.addEventListener("click", e => {
    e.preventDefault();
    downvotesBox.textContent = ++downvoteCount;
    calculateTotalVotes(upvoteCount, downvoteCount);
  })

  function calculateTotalVotes(upvotes, downvotes) {
    totalBox.textContent = upvotes - downvotes;
  }
})();