// Convert any common YouTube URL form into an embeddable one
export const getYoutubeEmbedUrl = (url) => {
  if (!url) return "";
  const trimmed = url.trim();
  if (trimmed.includes("/embed/")) return trimmed;
  let id = "";
  if (trimmed.includes("youtu.be/")) {
    id = trimmed.split("youtu.be/")[1]?.split(/[?&#]/)[0];
  } else if (trimmed.includes("watch?v=")) {
    id = trimmed.split("watch?v=")[1]?.split(/[&#]/)[0];
  } else if (trimmed.includes("/shorts/")) {
    id = trimmed.split("/shorts/")[1]?.split(/[?&#]/)[0];
  }
  return id ? `https://www.youtube.com/embed/${id}` : "";
};
