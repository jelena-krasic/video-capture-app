import PropTypes from 'prop-types';
import styles from "./CapturedImage.module.css";

function CapturedImage({ imageData }) {
  if (!imageData) return null;

  return (
    <section className={styles.container} aria-labelledby="captured-photo-title">
      <h2 id="captured-photo-title" className={styles.title}>Captured Photo</h2>
      <img
        src={imageData}
        alt="Your captured photo from the camera"
        className={styles.image}
      />
    </section>
  );
}

CapturedImage.propTypes = {
  imageData: PropTypes.string,
};

export default CapturedImage;