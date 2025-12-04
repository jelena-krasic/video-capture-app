import PropTypes from 'prop-types';
import styles from "./Instructions.module.css";

function Instructions({ onStart, isDisabled, hasCaptured }) {
  return (
    <section className={styles.container} aria-labelledby="instructions-title">
      <h1 id="instructions-title" className={styles.title}>Video Capture</h1>
      <p className={styles.description}>
        Click the button to allow camera access. A photo will be taken
        automatically after a few seconds.
      </p>
      <button
        type="button"
        className={styles.button}
        onClick={onStart}
        disabled={isDisabled}
        aria-label={hasCaptured ? "Retake photo and start camera again" : "Start camera and capture photo"}>
        {hasCaptured ? "Start again" : "Start"}
      </button>
    </section>
  );
}

Instructions.propTypes = {
  onStart: PropTypes.func.isRequired,
  isDisabled: PropTypes.bool.isRequired,
  hasCaptured: PropTypes.bool.isRequired,
};

export default Instructions;