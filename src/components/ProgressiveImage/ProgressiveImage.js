import { useEffect, useRef, useState } from "react";
import s from "./ProgressiveImage.module.css";

export default function ProgressiveImage({
                                             src,
                                             placeholder,
                                             alt = "",
                                             className = "",
                                             imgClassName = "",
                                             aspectRatio, // e.g. "16 / 9" or "1 / 1"
                                         }) {
    const [loaded, setLoaded] = useState(false);
    const [failed, setFailed] = useState(false);
    const imgRef = useRef(null);

    useEffect(() => {
        setLoaded(false);
        setFailed(false);

        const img = imgRef.current;
        if (!img) return;

        // If the image is already cached/complete, onLoad may never fire.
        if (img.complete && img.naturalWidth > 0) {
            setLoaded(true);
            return;
        }

        // Optional: force decode (more reliable load -> render)
        // Some failures show up here even when network is 200.
        if (img.decode) {
            img
                .decode()
                .then(() => setLoaded(true))
                .catch(() => {
                    // decode can fail even when request succeeds
                    // fall back to onLoad/onError and mark failed if needed
                });
        }
    }, [src]);

    return (
        <div
            className={`${s.wrapper} ${className}`}
            style={aspectRatio ? { aspectRatio } : undefined}
        >
            {placeholder && (
                <img
                    src={placeholder}
                    alt=""
                    aria-hidden="true"
                    className={`${s.image} ${s.placeholder} ${loaded ? s.hidden : ""}`}
                />
            )}

            <img
                ref={imgRef}
                src={src}
                alt={alt}
                className={`${s.image} ${s.full} ${imgClassName} ${
                    loaded ? s.visible : ""
                } ${failed ? s.failed : ""}`}
                onLoad={() => setLoaded(true)}
                onError={() => setFailed(true)}
                // try temporarily removing lazy while debugging:
                // loading="lazy"
            />

            {failed && (
                <div className={s.fallback} role="img" aria-label={alt}>
                    Image failed to load
                </div>
            )}
        </div>
    );
}
