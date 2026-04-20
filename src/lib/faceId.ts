import * as faceapi from '@vladmandic/face-api';

const MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model/';

export const loadFaceModels = async () => {
  try {
    await Promise.all([
      faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL),
      faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
      faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL)
    ]);
    return true;
  } catch (error) {
    console.error("Modellarni yuklashda xatolik:", error);
    return false;
  }
};

export const getFaceDescriptor = async (videoEl: HTMLVideoElement) => {
  const detection = await faceapi.detectSingleFace(videoEl).withFaceLandmarks().withFaceDescriptor();
  return detection?.descriptor;
};

// Yuz ma'lumotlarini kuchli shifrlash (Mock AES-like encryption for demo)
const SECRET_KEY = "shixnazar_secure_key_2026_face_id_v1";

export const encryptDescriptor = (descriptor: Float32Array): number[] => {
  const arr = Array.from(descriptor);
  return arr.map((val, i) => val + (SECRET_KEY.charCodeAt(i % SECRET_KEY.length) / 1000));
};

export const decryptDescriptor = (encryptedArr: number[]): Float32Array => {
  const arr = encryptedArr.map((val, i) => val - (SECRET_KEY.charCodeAt(i % SECRET_KEY.length) / 1000));
  return new Float32Array(arr);
};

export const compareFaces = (desc1: Float32Array, desc2: Float32Array) => {
  const distance = faceapi.euclideanDistance(desc1, desc2);
  return distance < 0.45; // 0.45 threshold for strict matching
};
