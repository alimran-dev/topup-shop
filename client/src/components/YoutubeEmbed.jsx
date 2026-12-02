import PropTypes from "prop-types";
import { getYoutubeEmbedUrl } from "../utils/youtube";

const YoutubeEmbed = ({ url, title = "Video tutorial", className = "" }) => {
  const embedUrl = getYoutubeEmbedUrl(url);
  if (!embedUrl) return null;

  return (
    <div className={`border-2 rounded-md overflow-hidden ${className}`}>
      <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
        <iframe
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute top-0 left-0 w-full h-full"
        ></iframe>
      </div>
    </div>
  );
};

YoutubeEmbed.propTypes = {
  url: PropTypes.string,
  title: PropTypes.string,
  className: PropTypes.string,
};

export default YoutubeEmbed;
