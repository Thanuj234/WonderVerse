import api from "./api";

export async function uploadImage(
  file,
  onProgress
) {
  const formData = new FormData();

  formData.append("file", file);

  const response = await api.post(
    "/media/upload",
    formData,
    {
      headers: {
        "Content-Type": undefined,
      },

      timeout: 60000,

      onUploadProgress: event => {
        if (event.total) {
          const percentage = Math.round(
            (event.loaded * 100) / event.total
          );

          onProgress?.(percentage);
        }
      },
    }
  );

  return response.data;
}