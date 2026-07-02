import ImageKit from "imagekit";
import dotenv from "dotenv";

dotenv.config();

const urlEndpoint = process.env.IMAGEKIT_URL_ENDPOINT;

if (!urlEndpoint) {
  throw new Error("IMAGEKIT_URL_ENDPOINT is required");
}

const normalizedUrlEndpoint = urlEndpoint.endsWith("/")
  ? urlEndpoint
  : `${urlEndpoint}/`;

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: normalizedUrlEndpoint,
});

export default imagekit;