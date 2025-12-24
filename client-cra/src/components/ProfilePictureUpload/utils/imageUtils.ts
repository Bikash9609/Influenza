export const createImage = (url: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.addEventListener('load', () => resolve(img));
    img.addEventListener('error', (error) => reject(error));
    img.setAttribute('crossOrigin', 'anonymous');
    img.src = url;
  });

export const getRadianAngle = (degreeValue: number) => {
  return (degreeValue * Math.PI) / 180;
};

export const getCroppedImage = async (imageFile: File, crop: any) => {
  const image = await createImage(URL.createObjectURL(imageFile));
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;

  const scaleX = image.naturalWidth / image.width;
  const scaleY = image.naturalHeight / image.height;
  canvas.width = crop.width;
  canvas.height = crop.height;

  ctx.drawImage(
    image,
    crop.x * scaleX,
    crop.y * scaleY,
    crop.width * scaleX,
    crop.height * scaleY,
    0,
    0,
    crop.width,
    crop.height
  );

  // Compress the image by setting a lower quality (e.g. 0.8)
  const quality = 0.8;
  const dataUrl = canvas.toDataURL('image/jpeg', quality);

  // Convert the data URL to a Blob
  const base64Data = dataUrl.split(',')[1];
  const mime = dataUrl.split(',')[0].split(':')[1].split(';')[0];
  const binaryData = atob(base64Data);
  const dataArray = new Uint8Array(binaryData.length);
  for (let i = 0; i < binaryData.length; i++) {
    dataArray[i] = binaryData.charCodeAt(i);
  }
  const blob = new Blob([dataArray.buffer], { type: mime });

  return blob;
};
