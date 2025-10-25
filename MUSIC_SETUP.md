# Background Music Setup

To add your background music to the landing page:

## Step 1: Add Your Music File

1. Place your music file in the `public` folder
2. Name it one of these options:
   - `background-music.mp3` (recommended)
   - `background-music.ogg`
   - `background-music.wav`

## Step 2: Supported Formats

The background music component supports multiple audio formats:
- **MP3** (most compatible)
- **OGG** (good for web)
- **WAV** (uncompressed, larger file size)

## Step 3: File Location

Your music file should be located at:
```
public/background-music.mp3
```

## How It Works

- ✅ **Automatic Playback**: Music starts automatically when the page loads
- ✅ **Looping**: Music loops continuously for ambient background sound
- ✅ **Volume Control**: Set to 30% volume for subtle background music
- ✅ **Browser Compatibility**: Handles autoplay restrictions gracefully
- ✅ **User Interaction**: Starts playing on first user interaction if autoplay is blocked
- ✅ **No UI**: Completely hidden - no music player interface

## Browser Autoplay Policy

Most modern browsers block autoplay for user experience reasons. The component handles this by:
1. Attempting to play immediately when the page loads
2. If blocked, it will start playing on the first user interaction (click, keypress, touch)

## Customization

If you want to modify the volume or behavior, edit `src/app/components/BackgroundMusic.tsx`:
- Change `audio.volume = 0.3` to adjust volume (0.0 to 1.0)
- Modify the file paths in the `<source>` tags if using different filenames

## File Size Recommendations

For web performance:
- Keep file size under 5MB if possible
- Consider using MP3 format for best compatibility
- For longer tracks, consider using lower bitrate to reduce file size
