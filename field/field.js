(() => {
  const photo = document.getElementById("current");
  const choices = [...document.querySelectorAll(".choices button")];
  const confirm = document.getElementById("confirm");
  const reset = document.getElementById("reset");
  const feedback = document.getElementById("feedback");
  const descriptions = [photo.alt, "The whole dock, boat and shoreline are visible beyond the house."];
  const prompt = feedback.textContent;
  let selected = 0;

  function select(index) {
    selected = index;
    choices.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
    photo.src = choices[index].querySelector("img").src;
    photo.alt = descriptions[index];
    feedback.textContent = "Photo " + (index + 1) + " selected. Confirm your choice.";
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
      feedback.textContent = "The end of the dock is cut off. Check photo 2 or flag a retake on site.";
      return;
    }
    completed(true);
    feedback.textContent = "The entire dock is visible. Both views are ready for the delivery PDF.";
    reset.focus({ preventScroll: true });
  });
  reset.addEventListener("click", () => {
    completed(false);
    select(0);
    feedback.textContent = prompt;
    choices[0].focus({ preventScroll: true });
  });
  document.querySelectorAll(".interactive").forEach(element => element.hidden = false);
})();
