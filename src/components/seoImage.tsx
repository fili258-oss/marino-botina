import * as reacrt from 'react';

interface SeoImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

const SeoImage: reacrt.FC<SeoImageProps> = ({ src, alt, width, height }) => {
  return (
    <img src={src} alt={alt} width={width} height={height} />
  );
};

export default SeoImage;