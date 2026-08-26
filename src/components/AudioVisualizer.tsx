import React, { useEffect, useRef, useState } from 'react';

interface AudioVisualizerProps {
  isRecording: boolean;
  barCount?: number;
  height?: number;
  activeColor?: string;
  theme?: 'dark' | 'light';
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({
  isRecording,
  barCount = 16,
  height = 48,
  activeColor = '#4d1bdb',
  theme = 'dark',
}) => {
  const [levels, setLevels] = useState<number[]>(() => Array(barCount).fill(15));
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    let audioContext: AudioContext | null = null;
    let analyser: AnalyserNode | null = null;
    let mediaStream: MediaStream | null = null;
    let isRealAudioActive = false;

    if (isRecording) {
      // Try accessing real mic if allowed, else fallback gracefully to organic sine wave simulator
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices
          .getUserMedia({ audio: true })
          .then((stream) => {
            mediaStream = stream;
            const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
            audioContext = new AudioCtx();
            analyser = audioContext.createAnalyser();
            analyser.fftSize = 64;
            const source = audioContext.createMediaStreamSource(stream);
            source.connect(analyser);
            isRealAudioActive = true;

            const dataArray = new Uint8Array(analyser.frequencyBinCount);

            const updateFromMic = () => {
              if (analyser && isRecording) {
                analyser.getByteFrequencyData(dataArray);
                const step = Math.floor(dataArray.length / barCount);
                const newLevels = Array.from({ length: barCount }, (_, i) => {
                  const val = dataArray[i * step] || 0;
                  return Math.max(12, (val / 255) * 100);
                });
                setLevels(newLevels);
                animationFrameRef.current = requestAnimationFrame(updateFromMic);
              }
            };
            updateFromMic();
          })
          .catch(() => {
            // Fallback simulation
            isRealAudioActive = false;
            runSimulatedWave();
          });
      } else {
        runSimulatedWave();
      }
    } else {
      setLevels(Array(barCount).fill(12));
    }

    function runSimulatedWave() {
      let t = 0;
      const animate = () => {
        t += 0.12;
        const newLevels = Array.from({ length: barCount }, (_, i) => {
          const wave1 = Math.sin(t + i * 0.4);
          const wave2 = Math.cos(t * 1.5 + i * 0.2);
          const raw = 30 + Math.abs(wave1 * 35 + wave2 * 25);
          return Math.max(15, Math.min(95, raw));
        });
        setLevels(newLevels);
        animationFrameRef.current = requestAnimationFrame(animate);
      };
      animate();
    }

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (mediaStream) mediaStream.getTracks().forEach((track) => track.stop());
      if (audioContext) audioContext.close();
    };
  }, [isRecording, barCount]);

  return (
    <div
      className="flex items-center justify-center gap-1 sm:gap-1.5 px-3 py-1.5 rounded-full"
      style={{ height }}
    >
      {levels.map((lvl, index) => {
        const isCenter = Math.abs(index - barCount / 2) < barCount / 4;
        const barHeight = isRecording ? `${Math.max(15, lvl)}%` : '15%';

        return (
          <div
            key={index}
            className="w-1 sm:w-1.5 rounded-full transition-all duration-75"
            style={{
              height: barHeight,
              backgroundColor: isRecording
                ? isCenter
                  ? activeColor
                  : theme === 'dark'
                  ? '#818cf8'
                  : '#a5b4fc'
                : theme === 'dark'
                ? '#475569'
                : '#cbd5e1',
              boxShadow: isRecording && isCenter ? `0 0 10px ${activeColor}80` : 'none',
            }}
          />
        );
      })}
    </div>
  );
};
