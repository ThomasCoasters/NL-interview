const videoDialog = document.getElementById("video-dialog");
const mapVideo = document.getElementById("map-video");
const videoError = document.getElementById("video-error");

document.querySelectorAll(".map-marker").forEach((marker) => {
  marker.addEventListener("click", async () => {
    const videoPath = marker.dataset.video;
    if (!videoPath) {
      videoError.textContent = "This map marker does not have a video path.";
      videoDialog.showModal();
      return;
    }

    videoError.textContent = "";
    mapVideo.src = videoPath;
    videoDialog.showModal();

    try {
      await mapVideo.play();
    } catch (error) {
      console.error("Unable to start the map video.", error);
      videoError.textContent = "The video could not start. Use the player controls to try again.";
    }
  });
});

document.getElementById("close-video").addEventListener("click", () => {
  videoDialog.close();
});

videoDialog.addEventListener("close", () => {
  mapVideo.pause();
  mapVideo.removeAttribute("src");
  mapVideo.load();
  videoError.textContent = "";
});

mapVideo.addEventListener("error", () => {
  console.error("Unable to load the map video.", mapVideo.error);
  videoError.textContent = "The video could not be loaded. Check the data-video path.";
});
