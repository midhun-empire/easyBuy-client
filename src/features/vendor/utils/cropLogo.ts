import type { Area } from "react-easy-crop";

function createImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();

    image.onload = () => resolve(image);

    image.onerror = () => {
      reject(new Error("Unable to load image"));
    };

    image.src = url;
  });
}

function getRadianAngle(degreeValue: number): number {
  return (degreeValue * Math.PI) / 180;
}

export async function cropLogo(
  imageSrc: string,

  pixelCrop: Area,

  rotation: number = 0,
): Promise<File> {
  const image = await createImage(imageSrc);

  const canvas = document.createElement("canvas");

  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Unable to initialize canvas");
  }

  const rotationRadians = getRadianAngle(rotation);

  const width = image.naturalWidth;

  const height = image.naturalHeight;

  const rotatedWidth = Math.ceil(
    Math.abs(Math.cos(rotationRadians) * width) +
      Math.abs(Math.sin(rotationRadians) * height),
  );

  const rotatedHeight = Math.ceil(
    Math.abs(Math.sin(rotationRadians) * width) +
      Math.abs(Math.cos(rotationRadians) * height),
  );

  canvas.width = rotatedWidth;

  canvas.height = rotatedHeight;

  context.translate(
    rotatedWidth / 2,

    rotatedHeight / 2,
  );

  context.rotate(rotationRadians);

  context.drawImage(
    image,

    -width / 2,

    -height / 2,
  );

  const outputCanvas = document.createElement("canvas");

  const outputContext = outputCanvas.getContext("2d");

  if (!outputContext) {
    throw new Error("Unable to initialize output canvas");
  }

  // Final logo dimensions

  outputCanvas.width = 500;

  outputCanvas.height = 500;

  outputContext.imageSmoothingEnabled = true;

  outputContext.imageSmoothingQuality = "high";

  outputContext.drawImage(
    canvas,

    pixelCrop.x,

    pixelCrop.y,

    pixelCrop.width,

    pixelCrop.height,

    0,

    0,

    500,

    500,
  );

  return new Promise((resolve, reject) => {
    outputCanvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Unable to crop store logo"));

          return;
        }

        resolve(
          new File(
            [blob],

            "store-logo.webp",

            {
              type: "image/webp",

              lastModified: Date.now(),
            },
          ),
        );
      },

      "image/webp",

      0.95,
    );
  });
}
