import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import { TbCurrencyTaka } from "react-icons/tb";
import ImageSwiper from "../../components/reusuable/ImageSwiper/ImageSwiper";

const ItemCard = ({ item, statLabels, isSold, compact, showPrice = true }) => {
  const navigate = useNavigate();
  const hasDiscount =
    item?.offerPrice != null &&
    item?.originalPrice != null &&
    item.offerPrice < item.originalPrice;

  return (
    <div className="border-2 border-slate-200 border-b-4 border-b-primary rounded-xl overflow-hidden flex flex-col h-full">
      {/* images — `isolate` keeps the overlay's z-index inside this card so it
          can never stack above the sticky navbar / bottom nav (both z-20) */}
      <div className="relative isolate">
        <ImageSwiper
          images={item?.images}
          delayMs={item?.swiperDelay}
          maxHeightClass={
            compact ? "max-h-32 md:max-h-56" : "max-h-80 md:max-h-56"
          }
        />

        {/* diagonal "Sold" stamp, bottom-left to top-right */}
        {isSold && (
          <div className="absolute inset-0 z-20 overflow-hidden pointer-events-none">
            {/* darken + desaturate the artwork so the stamp pops */}
            <span className="absolute inset-0 bg-black/50 backdrop-grayscale"></span>
            {/* coloured glow behind the ribbon */}
            <span className="sold-glow absolute inset-0"></span>

            {/* the ribbon itself */}
            <div className="absolute top-1/2 left-1/2 w-[200%] -translate-x-1/2 -translate-y-1/2 -rotate-[35deg] sold-ribbon border-y-[3px] border-white/80 py-1.5 md:py-2 text-center">
              <span
                className={`sold-ribbon-text block font-black uppercase leading-none ${
                  compact
                    ? "text-base tracking-[0.2em] pl-[0.2em] md:text-3xl md:tracking-[0.45em] md:pl-[0.45em]"
                    : "text-2xl tracking-[0.45em] pl-[0.45em] md:text-3xl"
                }`}
              >
                Sold
              </span>
            </div>
          </div>
        )}

        {/* unique item number, bottom-right of the image */}
        {item?.itemNumber && (
          <span
            className={`absolute bottom-1.5 right-1.5 z-30 bg-black/70 text-white font-bold rounded-md tracking-wide ${
              compact
                ? "text-[8px] px-1 py-0.5 md:text-xs md:px-2 md:py-0.5"
                : "text-[11px] px-2 py-0.5 md:text-xs"
            }`}
          >
            #{item.itemNumber}
          </span>
        )}
      </div>

      {/* title sits flush under the image */}
      <div className="px-2 pt-0 pb-2 md:px-3 md:pb-3 flex flex-col flex-1 gap-2">
        {/* title */}
        <h3
          className={`font-bold leading-tight line-clamp-2 ${
            compact ? "text-[11px] md:text-base" : "text-base"
          }`}
        >
          {item?.title}
        </h3>

        {/* 4 stats in one line */}
        <div
          className={
            compact
              ? "grid grid-cols-2 md:grid-cols-4 gap-0.5 md:gap-1 border-y py-1 md:py-1.5"
              : "grid grid-cols-4 gap-1 border-y py-1.5"
          }
        >
          {statLabels?.map((label, idx) => (
            <div key={idx} className="text-center">
              <p
                className={`text-gray-500 leading-tight truncate ${
                  compact ? "text-[8px] md:text-[11px]" : "text-[11px]"
                }`}
              >
                {label}
              </p>
              <p
                className={`font-bold leading-tight ${
                  compact ? "text-[10px] md:text-sm" : "text-sm"
                }`}
              >
                {item?.stats?.[idx] ?? 0}
              </p>
            </div>
          ))}
        </div>

        {/* short description */}
        {item?.shortDescription && (
          <p
            className={`text-xs text-gray-600 line-clamp-2 ${
              compact ? "hidden md:block" : ""
            }`}
          >
            {item.shortDescription}
          </p>
        )}

        {/* prices — the admin can mask them site-wide */}
        <div className="flex items-center gap-2 flex-wrap mt-auto">
          {!showPrice ? (
            <span
              className={`flex items-center font-bold text-secondary ${
                compact ? "text-sm md:text-lg" : "text-base md:text-lg"
              }`}
            >
              <TbCurrencyTaka />
              *****
            </span>
          ) : (
            <>
              {hasDiscount && (
                <span
                  className={`flex items-center text-gray-400 line-through ${
                    compact ? "text-[10px] md:text-sm" : "text-xs md:text-sm"
                  }`}
                >
                  <TbCurrencyTaka />
                  {item?.originalPrice}
                </span>
              )}
              <span
                className={`flex items-center font-bold text-secondary ${
                  compact ? "text-sm md:text-lg" : "text-base md:text-lg"
                }`}
              >
                <TbCurrencyTaka />
                {item?.offerPrice ?? item?.originalPrice}
              </span>
            </>
          )}
        </div>

        {/* details button */}
        <button
          onClick={() => navigate(`/item/${item?._id}`)}
          className={`bg-gradient-to-r from-primary to-secondary w-full rounded-md font-semibold text-white ${
            compact
              ? "text-[11px] py-1 md:text-sm md:py-1.5"
              : "text-sm py-1.5"
          }`}
        >
          Details
        </button>
      </div>
    </div>
  );
};

ItemCard.propTypes = {
  item: PropTypes.object.isRequired,
  statLabels: PropTypes.arrayOf(PropTypes.string),
  isSold: PropTypes.bool,
  compact: PropTypes.bool,
};

export default ItemCard;
