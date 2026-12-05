const PLACEHOLDER_PHOTO = '/img/founder.svg';
const LEGACY_PLACEHOLDER_PHOTOS = new Set([PLACEHOLDER_PHOTO, '/img/neha-sehgal.jpg']);

export function getFounderPhoto(photo: string, name: string, title: string, siteName: string) {
  const isPlaceholder = !photo || LEGACY_PLACEHOLDER_PHOTOS.has(photo);
  return {
    src: isPlaceholder ? PLACEHOLDER_PHOTO : photo,
    alt: isPlaceholder
      ? 'Illustration of a person meditating in front of a rising sun'
      : `${name}, ${title} at ${siteName}`,
  };
}
