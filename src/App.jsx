import styles from "./App.module.css";
import Instructions from "./components/instructions/Instructions";
import VideoPreview from "./components/video-preview/VideoPreview";
import CapturedImage from "./components/captured-image/CapturedImage";
import useCamera from "./hooks/useCamera";

function App() {
  const {
    videoRef,
    stream,
    error,
    isLoading,
    capturedImage,
    countdown,
    videoStopped,
    startCamera
  } = useCamera();

  const isButtonDisabled = isLoading || (stream !== null && !capturedImage);

  const showVideoPreview = isLoading || stream || error || capturedImage;

  return (
    <main className={styles.container}>
      <Instructions
        onStart={startCamera}
        isDisabled={isButtonDisabled}
        hasCaptured={!!capturedImage}
      />

      {showVideoPreview && (
        <section className={styles.videoArea}>
          <VideoPreview
            videoRef={videoRef}
            stream={stream}
            error={error}
            isLoading={isLoading}
            countdown={countdown}
            videoStopped={videoStopped}
          />
        </section>
      )}

      <CapturedImage imageData={capturedImage} />
    </main>
  )
}

export default App;
