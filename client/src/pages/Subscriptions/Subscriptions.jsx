import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import Loader from "../../components/Loader";
import YoutubeEmbed from "../../components/YoutubeEmbed";
import { getYoutubeEmbedUrl } from "../../utils/youtube";

const Subscriptions = () => {
  const [types, setTypes] = useState([]);
  const [packages, setPackages] = useState([]);
  const [tutorialUrl, setTutorialUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const axiosPublic = useAxiosPublic();

  useEffect(() => {
    window.scrollTo(0, 0);
    Promise.all([
      axiosPublic.get("/subscription/catalog"),
      // Tutorial is optional — a failure here must not block the catalog.
      axiosPublic.get("/site-settings").catch(() => ({ data: {} })),
    ])
      .then(([catalogRes, settingsRes]) => {
        setTypes(catalogRes.data?.types || []);
        setPackages(catalogRes.data?.packages || []);
        setTutorialUrl(settingsRes.data?.subscriptionTutorialUrl || "");
      })
      .catch(() => toast.error("Failed to load subscriptions!"))
      .finally(() => setLoading(false));
  }, [axiosPublic]);

  if (loading) {
    return <Loader isLoading={true} />;
  }

  // Only types that actually have packages are worth linking into.
  const visibleTypes = types.filter(
    (type) => packages.filter((p) => p.typeId === type._id).length > 0
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-xl md:text-3xl uppercase bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-bold text-center">
        Subscription Plans
      </h2>

      {visibleTypes.length === 0 ? (
        <p className="text-center text-gray-400 mt-10">
          No subscription packages available right now.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          {visibleTypes.map((type) => {
            const packageCount = packages.filter(
              (p) => p.typeId === type._id
            ).length;
            return (
              <Link
                key={type._id}
                to={`/subscription/${type._id}`}
                className="border-2 border-slate-200 border-b-4 border-b-primary rounded-xl overflow-hidden flex flex-col hover:shadow-md transition-shadow"
              >
                <div className="w-full h-40 bg-slate-100">
                  {type.image ? (
                    <img
                      src={type.image}
                      alt={type.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-r from-primary to-secondary">
                      <span className="text-white font-bold text-center px-3">
                        {type.name}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="text-lg font-bold">{type.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {packageCount} {packageCount === 1 ? "package" : "packages"}
                  </p>
                  <span className="mt-auto pt-3 text-sm font-semibold text-primary">
                    View packages →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {getYoutubeEmbedUrl(tutorialUrl) && (
        <div className="mt-10">
          <h3 className="text-lg md:text-xl font-bold text-center mb-4">
            Tutorial
          </h3>
          <YoutubeEmbed
            url={tutorialUrl}
            title="Subscription plans tutorial"
          />
        </div>
      )}
    </div>
  );
};

export default Subscriptions;
