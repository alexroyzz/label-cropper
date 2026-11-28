export class CropAreaError extends RangeError {}

export function getManualCropBox(box, width, height) {
  const values = [box?.x, box?.y, box?.w, box?.h, width, height];
  if (
    !values.every(Number.isFinite) ||
    width <= 0 ||
    height <= 0 ||
    [box.x, box.y, box.w, box.h].some((value) => value < 0 || value > 1)
  ) {
    throw new CropAreaError('The crop area must use valid page percentages.');
  }

  const left = box.x * width;
  const right = Math.min(left + box.w * width, width);
  const top = height - box.y * height;
  const bottom = Math.max(top - box.h * height, 0);
  if (right <= left || top <= bottom) {
    throw new CropAreaError('The crop area must have a positive width and height.');
  }
  return { left, right, top, bottom };
}

export function getMeeshoOutputLayout(width, height) {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    throw new CropAreaError('The label must have a positive width and height.');
  }

  const scale = 0.94;
  const contentWidth = width * scale;
  const contentHeight = height * scale;
  return {
    x: (width - contentWidth) / 2,
    y: (height - contentHeight) / 2,
    width: contentWidth,
    height: contentHeight,
  };
}
