import { IMAGE_BASE_URL } from "../config";

const Image = ({ src, alt, className }) => {
  return (
    <img
      src={`${IMAGE_BASE_URL}/${src}`}
      alt={alt}
      className={className}
    />
  );
};

export default Image;