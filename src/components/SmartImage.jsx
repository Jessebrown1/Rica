import { useEffect, useRef, useState } from 'react';

/** <img> with a shimmer placeholder and a soft fade/zoom-in once loaded. */
export default function SmartImage({ className = '', style, position, ...props }) {
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth) setLoaded(true);
  }, [props.src]);

  return (
    <img
      ref={ref}
      {...props}
      className={`smart-img ${loaded ? 'is-loaded' : ''} ${className}`}
      style={position ? { objectPosition: position, ...style } : style}
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(true)}
    />
  );
}
