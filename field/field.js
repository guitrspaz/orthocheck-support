(() => {
  const photo = document.getElementById("current");
  const choices = [...document.querySelectorAll(".choices button")];
  const confirm = document.getElementById("confirm");
  const reset = document.getElementById("reset");
  const feedback = document.getElementById("feedback");
  const descriptions = [photo.alt, "The whole dock, boat and shoreline are visible beyond the house."];
  const verdict = document.getElementById("verdict");
  const reason = document.getElementById("reason");
  let selected = 0;

  function showFeedback(result, title, explanation) {
    feedback.dataset.result = result;
    verdict.textContent = title;
    reason.textContent = explanation;
  }

  function select(index) {
    selected = index;
    choices.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
    photo.src = choices[index].querySelector("img").src;
    photo.alt = descriptions[index];
    showFeedback("selected", "Photo " + (index + 1) + " selected",
      "Can you see the shoreline and both ends of the dock?");
  }

  function completed(done) {
    document.getElementById("count").textContent = (done ? 2 : 1) + " of 2 views confirmed";
    document.getElementById("progress").value = done ? 2 : 1;
    choices.forEach(button => button.disabled = done);
    confirm.hidden = done;
    reset.hidden = !done;
  }

  choices.forEach((button, i) => button.addEventListener("click", () => select(i)));
  confirm.addEventListener("click", () => {
    if (selected === 0) {
      showFeedback("incorrect", "Incorrect · Photo 1",
        "The bottom edge cuts off the far end of the dock.");
      return;
    }
    completed(true);
    showFeedback("correct", "Correct · Photo 2",
      "The shoreline and the entire dock are in frame.");
    reset.focus({ preventScroll: true });
  });
  reset.addEventListener("click", () => {
    completed(false);
    select(0);
    choices[0].focus({ preventScroll: true });
  });
  select(0);
  document.querySelectorAll(".interactive").forEach(element => element.hidden = false);
})();
