import { createOpenGraphImage, openGraphContentType, openGraphSize } from "@/lib/opengraph";

export const alt = "Miguel Moraes — Software Engineering, Android Security, Cybersecurity and AI";
export const size = openGraphSize;
export const contentType = openGraphContentType;

export default function OpenGraphImage() {
  return createOpenGraphImage();
}
