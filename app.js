const webcam = document.getElementById("webcam");
const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const statusText = document.getElementById("status");
const placeholder = document.getElementById("placeholder");

let stream = null;

const updateStatus = (message) => {
  statusText.textContent = message;
};

const setStreamingState = (isStreaming) => {
  startButton.disabled = isStreaming;
  stopButton.disabled = !isStreaming;
  placeholder.classList.toggle("hidden", isStreaming);
};

const startWebcam = async () => {
  if (stream) {
    return;
  }

  updateStatus("웹캠을 연결하는 중입니다...");

  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: {
        width: { ideal: 1280 },
        height: { ideal: 720 },
      },
      audio: false,
    });

    webcam.srcObject = stream;
    setStreamingState(true);
    updateStatus("웹캠 영상이 표시되고 있습니다.");
  } catch (error) {
    stream = null;
    setStreamingState(false);
    const message = error instanceof Error ? error.message : "알 수 없는 오류가 발생했습니다.";
    updateStatus(`웹캠을 시작할 수 없습니다: ${message}`);
  }
};

const stopWebcam = () => {
  if (!stream) {
    return;
  }

  stream.getTracks().forEach((track) => track.stop());
  webcam.srcObject = null;
  stream = null;
  setStreamingState(false);
  updateStatus("웹캠이 중지되었습니다.");
};

startButton.addEventListener("click", startWebcam);
stopButton.addEventListener("click", stopWebcam);

window.addEventListener("beforeunload", () => {
  stopWebcam();
});

if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
  startButton.disabled = true;
  updateStatus("이 브라우저는 웹캠 API를 지원하지 않습니다.");
}
