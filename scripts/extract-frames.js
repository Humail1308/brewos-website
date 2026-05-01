const { execSync } = require('child_process')
const path = require('path')
const fs = require('fs')

const videoPath = path.join(process.cwd(), 'public/videos/brewos-hero.mp4')
const outputDir = path.join(process.cwd(), 'public/frames')

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true })
}

// 6fps x 8s = 48 frames total
execSync(
  `ffmpeg -i "${videoPath}" -vf fps=6 -q:v 3 "${outputDir}/frame_%04d.jpg"`,
  { stdio: 'inherit' }
)
console.log('Frames extracted to public/frames/')