'use client';

import { useEffect, useRef } from 'react';

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {

      audio.loop = true;
      audio.volume = 0.1;
      
      const playAudio = async () => {
        try {
          await audio.play();
        } catch (error) {
          console.log('Autoplay prevented by browser');
        }
      };

      playAudio();

      const handleUserInteraction = () => {
        playAudio();
        document.removeEventListener('click', handleUserInteraction);
        document.removeEventListener('keydown', handleUserInteraction);
        document.removeEventListener('touchstart', handleUserInteraction);
      };

      document.addEventListener('click', handleUserInteraction);
      document.addEventListener('keydown', handleUserInteraction);
      document.addEventListener('touchstart', handleUserInteraction);

      return () => {
        document.removeEventListener('click', handleUserInteraction);
        document.removeEventListener('keydown', handleUserInteraction);
        document.removeEventListener('touchstart', handleUserInteraction);
      };
    }
  }, []);

  return (
    <audio
      ref={audioRef}
      preload="auto"
      style={{ display: 'none' }}
    >
      <source src="/background-music.mp3" type="audio/mpeg" />
      <source src="/background-music.ogg" type="audio/ogg" />
      <source src="/background-music.wav" type="audio/wav" />
      Your browser does not support the audio element.
    </audio>
  );
}
