import { useState, useRef, useCallback, useEffect } from 'react';


const getCameraError = (err) => {
    if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        return 'Camera access denied. Please allow camera permissions and try again.';
    }
    if (err.name === 'NotFoundError') {
        return 'No camera found on your device.';
    }
    if (err.name === 'NotReadableError') {
        return 'Camera is already in use by another application.';
    }
    return err.message || 'Failed to access camera. Please try again.';
};

const useCamera = () => {
    const [stream, setStream] = useState(null);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [capturedImage, setCapturedImage] = useState(null);
    const [countdown, setCountdown] = useState(null);
    const [videoStopped, setVideoStopped] = useState(false);

    const videoRef = useRef(null);
    const streamRef = useRef(null);
    const countdownIntervalRef = useRef(null);
    const timeoutRef = useRef(null);
    const hasStartedCountdownRef = useRef(false);

    const cleanupResources = useCallback(() => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }

        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }

        if (countdownIntervalRef.current) {
            clearInterval(countdownIntervalRef.current);
            countdownIntervalRef.current = null;
        }

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
    }, []);

    const startCamera = useCallback(async () => {
        cleanupResources();
        hasStartedCountdownRef.current = false;

        setIsLoading(true);
        setError(null);
        setCapturedImage(null);
        setCountdown(null);
        setVideoStopped(false);
        try {
            const isSecureContext = window.isSecureContext;
            const hasMediaDevices = !!navigator.mediaDevices;
            const hasGetUserMedia = hasMediaDevices && !!navigator.mediaDevices.getUserMedia;

            if (!isSecureContext && window.location.hostname !== 'localhost') {
                throw new Error('Camera access requires HTTPS. Please use https:// instead of http://');
            }

            if (!hasMediaDevices || !hasGetUserMedia) {
                throw new Error('Your browser does not support camera access. Please use a modern browser like Chrome or Safari.');
            }

            const mediaStream = await navigator.mediaDevices.getUserMedia({
                video: {
                    width: { ideal: 1280 },
                    height: { ideal: 720 },
                    facingMode: { ideal: 'user' }
                },
                audio: false
            });

            streamRef.current = mediaStream;
            setStream(mediaStream);
        } catch (err) {
            setIsLoading(false);
            setError(getCameraError(err));
        }
    }, [cleanupResources]);


    const stopCamera = useCallback(() => {
        cleanupResources();
        setStream(null);
        setCountdown(null);
        setVideoStopped(true);
    }, [cleanupResources]);


    const capturePhoto = useCallback(() => {
        try {
            if (!videoRef.current || !streamRef.current) {
                throw new Error('Video ref or stream not available');
            }
            const video = videoRef.current;

            if (video.videoWidth === 0 || video.videoHeight === 0) {
                throw new Error('Failed to capture photo. Video not ready.');
            }

            // Create canvas to capture video frame
            const canvas = document.createElement('canvas');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;

            const ctx = canvas.getContext('2d');
            if (!ctx) {
                throw new Error('Failed to get canvas context');
            }

            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            const imageData = canvas.toDataURL('image/png');
            setCapturedImage(imageData);

            stopCamera();
        } catch (err) {
            setError(err.message || 'Failed to capture photo. Please try again.');
        }
    }, [stopCamera]);


    const startCountdown = useCallback(() => {
        if (countdownIntervalRef.current) {
            clearInterval(countdownIntervalRef.current);
            countdownIntervalRef.current = null;
        }
        let count = 5;
        setCountdown(count);

        countdownIntervalRef.current = setInterval(() => {
            count -= 1;

            if (count === 0) {
                clearInterval(countdownIntervalRef.current);
                countdownIntervalRef.current = null;
                setCountdown(null);
                setTimeout(() => {
                    capturePhoto();
                }, 0);
            } else {
                setCountdown(count);
            }
        }, 1000);
    }, [capturePhoto]);


    useEffect(() => {
        if (!stream || !videoRef.current) return;
        const video = videoRef.current;
        video.srcObject = stream;

        const handleCanPlay = () => {
            if (!hasStartedCountdownRef.current && video.videoWidth > 0) {
                hasStartedCountdownRef.current = true;
                setIsLoading(false);
                timeoutRef.current = setTimeout(() => {
                    startCountdown();
                }, 500);
            }
        };

        video.addEventListener('canplay', handleCanPlay);
        video.addEventListener('playing', handleCanPlay);

        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
                timeoutRef.current = null;
            }
            video.removeEventListener('canplay', handleCanPlay);
            video.removeEventListener('playing', handleCanPlay);
        };
    }, [stream, startCountdown]);


    useEffect(() => {
        return () => {
            if (streamRef.current) {
                stopCamera();
            }
        };
    }, [stopCamera]);

    return {
        videoRef,
        stream,
        error,
        isLoading,
        capturedImage,
        countdown,
        videoStopped,
        startCamera,
        stopCamera,
    };
};

export default useCamera;

