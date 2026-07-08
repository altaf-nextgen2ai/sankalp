import sharp from 'sharp';
import fs from 'fs/promises';
import path from 'path';

export const compressImage = async (filePath, maxSizeMB = 5) => {
  const maxBytes = maxSizeMB * 1024 * 1024;
  const ext = path.extname(filePath).toLowerCase();
  
  // Only compress images

  const stat = await fs.stat(filePath);
  if (stat.size <= maxBytes) return filePath; // already small enough

  const outputPath = filePath.replace(/(\.[^.]+)$/, '_compressed$1');
  
  let quality = 80;
  let compressed;

  // Try compressing with decreasing quality until under limit
  for (let q = quality; q >= 20; q -= 10) {
    const buffer = await sharp(filePath)
      .jpeg({ quality: q })
      .toBuffer();
    
    if (buffer.length <= maxBytes || q === 20) {
      compressed = buffer;
      break;
    }
  }

  await fs.writeFile(outputPath, compressed);
  
  // Delete original
  await fs.unlink(filePath);
  
  return outputPath;
};
