const startButton = document.getElementById("start-button");
const intro = document.getElementById("intro");


function getIntroSource(hour) {
  if (hour >= 6 && hour < 12) {
    return "resources/morning_intro.mp4";
  }
  if (hour >= 12 && hour < 18) {
    return "resources/noon_intro.mp4";
  }
  return "resources/night_intro.mp4";
}


startButton.addEventListener("click", async () => {
  startButton.disabled = true;
  intro.src = getIntroSource(new Date().getHours());
  intro.hidden = false;
  intro.addEventListener("ended", introFinished, false);

  try {
    await intro.play();
    startButton.hidden = true;
  } catch (error) {
    console.error("Unable to start the intro video.", error);
    intro.hidden = true;
    startButton.disabled = false;
  }
});

intro.addEventListener("error", () => {
  console.error("Unable to load the intro video.", intro.error);
  intro.hidden = true;
  startButton.hidden = false;
  startButton.disabled = false;
});


function introFinished(e) {
  window.location.href = 'kaart.html';
}