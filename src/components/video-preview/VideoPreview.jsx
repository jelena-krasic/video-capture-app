import PropTypes from 'prop-types';
import styles from "./VideoPreview.module.css";

const VideoPreview = ({
  videoRef,
  stream,
  error,
  isLoading,
  countdown,
  videoStopped,
}) => {
  return (
    <div className={styles.container}>
      {isLoading && !stream && (
        <div className={styles.loadingState} role="status" aria-live="polite">
          <p className={styles.loadingMessage}>Waiting for camera...</p>
        </div>
      )}

      {error && !isLoading && !stream && (
        <div className={styles.errorState} role="alert" aria-live="assertive">
          <span className={styles.errorIcon} aria-hidden="true">⚠️</span>
          <p className={styles.errorMessage}>{error}</p>
        </div>
      )}

      {!stream && !isLoading && !error && videoStopped && (
        <div className={styles.stoppedState} role="status" aria-live="polite">
          <p>Video preview stopped</p>
        </div>
      )}

      {stream && !error && (
        <div>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={styles.video}
            aria-label="Live camera preview"
          />
          {countdown !== null && countdown > 0 && (
            <div className={styles.overlay} key={countdown} role="status" aria-live="polite">
              <span className={styles.number} aria-label={`Photo in ${countdown} seconds`}>
                {countdown}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

VideoPreview.propTypes = {
  videoRef: PropTypes.shape({ current: PropTypes.instanceOf(Element) }).isRequired,
  stream: PropTypes.object,
  error: PropTypes.string,
  isLoading: PropTypes.bool.isRequired,
  countdown: PropTypes.number,
  videoStopped: PropTypes.bool.isRequired,
};

export default VideoPreview;
