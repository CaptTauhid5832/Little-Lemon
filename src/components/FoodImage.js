import { useState } from 'react';

// Shows a photo from public/images. If the file isn't there yet,
// it shows a neutral placeholder instead of a broken image.
function FoodImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`image-placeholder ${className}`} role="img" aria-label={alt}>
        <span>{alt}</span>
      </div>
    );
  }

  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} />;
}

export default FoodImage;
