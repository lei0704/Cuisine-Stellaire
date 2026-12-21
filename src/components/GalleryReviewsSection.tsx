import React, { useEffect, useState } from 'react';
import { CheckCircle2, Maximize2, Star } from 'lucide-react';
import { CLIENT_REVIEWS, GALLERY_ITEMS } from '../data/stylingData';
import { calculateAverageReviewRating } from '../utils/bookingLogic';
import {
  BanquetSceneIllustration,
  CornerFlourish,
  FloralCornerSwirl,
  LaceDividerBand,
  LaceSectionDecor,
  VintageDivider,
} from './OrnateArtwork';

interface GuestSubmittedReview {
  id: string;
  name: string;
  eventType: string;
  qualityStars: number;
  satisfactionScore: number;
  comment: string;
  submittedAt: string;
}

const STORAGE_KEY = 'cs_guest_reviews_v1';

const QUALITY_LABELS: Record<number, string> = {
  1: 'Needs Care',
  2: 'Modest',
  3: 'Pleasant',
  4: 'Exquisite',
  5: 'Royal Perfection',
};

const SATISFACTION_FACES: Array<{
  score: number;
  label: string;
  color: string;
  bgActive: string;
}> = [
  { score: 1, label: 'Unhappy', color: '#8F2932', bgActive: '#F7E2E4' },
  { score: 2, label: 'Fair', color: '#A35E26', bgActive: '#F7EBDC' },
  { score: 3, label: 'Okay', color: '#A97A1F', bgActive: '#FAF2DF' },
  { score: 4, label: 'Happy', color: '#4A7A4E', bgActive: '#E5F2E6' },
  { score: 5, label: 'Delighted', color: '#73121E', bgActive: '#F9E7EA' },
];

const SmileyFaceSvg: React.FC<{ score: number; active: boolean; color: string }> = ({
  score,
  active,
  color,
}) => {
  const stroke = active ? color : '#8B715C';
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9 sm:h-10 sm:w-10" fill="none" aria-hidden="true">
      <circle
        cx="20"
        cy="20"
        r="16.5"
        fill={active ? '#FFF9EC' : '#FBF6EB'}
        stroke={stroke}
        strokeWidth={active ? '2.2' : '1.6'}
      />
      {/* Eyes */}
      {score === 5 ? (
        <>
          <path d="M12.5 16 Q14.5 13 16.5 16" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <path d="M23.5 16 Q25.5 13 27.5 16" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="14.5" cy="16" r="1.9" fill={stroke} />
          <circle cx="25.5" cy="16" r="1.9" fill={stroke} />
        </>
      )}
      {/* Mouth expressions */}
      {score === 1 && (
        <path d="M13 27 Q20 20.5 27 27" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" />
      )}
      {score === 2 && (
        <path d="M14 26 Q20 23 26 26" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" />
      )}
      {score === 3 && (
        <line x1="14" y1="25" x2="26" y2="25" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" />
      )}
      {score === 4 && (
        <path d="M13.5 23.5 Q20 29.5 26.5 23.5" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" />
      )}
      {score === 5 && (
        <path
          d="M12.5 22.5 Q20 32 27.5 22.5 Z"
          fill={color}
          fillOpacity="0.22"
          stroke={stroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
};

interface GalleryReviewsSectionProps {
  onInspectGallery?: (item: { src: string; title: string; subtitle?: string }) => void;
}

export const GalleryReviewsSection: React.FC<GalleryReviewsSectionProps> = ({
  onInspectGallery,
}) => {
  const [guestReviews, setGuestReviews] = useState<GuestSubmittedReview[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as GuestSubmittedReview[]) : [];
    } catch {
      return [];
    }
  });
  const [qualityStars, setQualityStars] = useState<number>(5);
  const [hoverStar, setHoverStar] = useState<number | null>(null);
  const [satisfactionScore, setSatisfactionScore] = useState<number>(5);
  const [guestName, setGuestName] = useState('');
  const [eventType, setEventType] = useState('Wedding Reception');
  const [comment, setComment] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [justSubmitted, setJustSubmitted] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(guestReviews));
    } catch {
      // ignore storage quota errors gracefully
    }
  }, [guestReviews]);

  const allRatings = [
    ...CLIENT_REVIEWS.map((r) => r.rating),
    ...guestReviews.map((g) => g.qualityStars),
  ];
  const avgRating = calculateAverageReviewRating(allRatings);
  const activeStarPreview = hoverStar ?? qualityStars;

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setErrorMsg('Please share your name so we may feature your kind note.');
      return;
    }
    const newEntry: GuestSubmittedReview = {
      id: `guest-${Date.now()}`,
      name: guestName.trim(),
      eventType,
      qualityStars,
      satisfactionScore,
      comment:
        comment.trim() ||
        'A refined and memorable celebration with Cuisine Stellaire.',
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    setGuestReviews((prev) => [newEntry, ...prev]);
    setGuestName('');
    setComment('');
    setErrorMsg(null);
    setJustSubmitted(true);
  };

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-transparent py-16 sm:py-24"
      aria-labelledby="gallery-reviews-heading"
    >
      <LaceSectionDecor showDamaskWash floralSize="h-44 w-44 sm:h-56 sm:w-56" floralOpacity="opacity-55" />
      <div className="relative z-10 mx-auto max-w-[1200px] px-8 sm:px-10 lg:px-12">
        <div className="text-center">
          <p className="font-display text-sm italic text-[#A97A1F]">
            An Established 4.8–5.0 Star Reputation Since 1975
          </p>
          <h2
            id="gallery-reviews-heading"
            className="mt-1 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-semibold text-[#4A0810] [text-wrap:balance]"
          >
            Celebrated Moments &amp; Reviews
          </h2>
          <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-[#73121E] tabular-nums">
            <Star className="h-4 w-4 fill-[#D9AF52] text-[#C6932E]" />
            {avgRating.toFixed(1)} Average Rating across {allRatings.length} Celebrations
          </p>
          <VintageDivider className="mx-auto my-5 max-w-md" />
        </div>

        {/* Banquet Gallery Grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item) => {
            const canInspect = Boolean(item.photoUrl && onInspectGallery);
            return (
              <figure
                key={item.id}
                className="gilded-frame group overflow-hidden rounded-2xl bg-[#FBF6EB] p-2.5 transition-transform duration-300 hover:-translate-y-1"
              >
                <button
                  type="button"
                  disabled={!canInspect}
                  onClick={() => {
                    if (item.photoUrl && onInspectGallery) {
                      onInspectGallery({
                        src: item.photoUrl,
                        title: item.title,
                        subtitle: item.caption,
                      });
                    }
                  }}
                  aria-label={canInspect ? `View ${item.title} full-size` : item.title}
                  className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#D9AF52]/45 text-left"
                >
                  <BanquetSceneIllustration
                    kind={item.kind}
                    srcOverride={item.photoUrl}
                    altText={`${item.title} — ${item.caption}`}
                    accentHex={item.accentHex}
                  />
                  {canInspect && (
                    <span
                      aria-hidden="true"
                      className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#D9AF52] bg-[#FBF6EB]/90 text-[#4A0810] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  )}
                </button>
                <figcaption className="px-2 pt-3 pb-1 text-center">
                  <p className="font-display text-base font-semibold text-[#4A0810]">{item.title}</p>
                  <p className="text-xs text-[#6E5445]">{item.caption}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Horizontal Crochet Lace Band Separating Gallery & Client Reviews */}
        <LaceDividerBand label="Celebrated Voices" className="my-12" />

        {/* 4.8 - 5.0 Star Reviews Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CLIENT_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="gilded-frame group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-[#FBF6EB] p-4 transition-transform duration-300 hover:-translate-y-1"
            >
              <CornerFlourish className="absolute top-1 left-1 h-7 w-7 opacity-75" />
              <CornerFlourish className="absolute top-1 right-1 h-7 w-7 rotate-90 opacity-75" />
              <CornerFlourish className="absolute bottom-1 left-1 h-7 w-7 -rotate-90 opacity-75" />
              <CornerFlourish className="absolute right-1 bottom-1 h-7 w-7 rotate-180 opacity-75" />
              <div>
                {/* Real Review Event / Dish Photograph */}
                <div className="aspect-[16/10] overflow-hidden rounded-xl border border-[#D9AF52]/50 bg-[#3B060B]">
                  <img
                    src={review.reviewPhotoUrl}
                    alt={review.reviewPhotoAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  />
                </div>

                {/* Star Rating Row */}
                <div className="mt-4 flex items-center gap-1" aria-label={`${review.rating.toFixed(1)} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={`h-4 w-4 ${
                        n <= Math.round(review.rating)
                          ? 'fill-[#D9AF52] text-[#C6932E]'
                          : 'text-[#D9AF52]/40'
                      }`}
                    />
                  ))}
                  <span className="ml-1.5 font-display text-sm font-semibold text-[#73121E] tabular-nums">
                    {review.rating.toFixed(1)}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-lg font-semibold text-[#4A0810]">
                  {review.headline}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed italic text-[#4F382B]">
                  “{review.quote}”
                </p>
              </div>

              {/* Client Profile Portrait & Attribution */}
              <div className="mt-4 flex items-center gap-3 border-t border-[#D9AF52]/35 pt-3">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[#D9AF52] bg-[#F4EAD3] shadow-sm">
                  <img
                    src={review.avatarUrl}
                    alt={`Portrait of ${review.client}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0 text-xs">
                  <p className="truncate font-semibold text-[#3B261C]">{review.client}</p>
                  <p className="truncate text-[#6E5445]">{review.eventType}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Guest Reviews Saved Locally */}
        {guestReviews.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {guestReviews.map((entry) => {
              const faceMeta =
                SATISFACTION_FACES.find((f) => f.score === entry.satisfactionScore) ??
                SATISFACTION_FACES[4];
              return (
                <article
                  key={entry.id}
                  className="gilded-frame relative flex flex-col justify-between rounded-2xl bg-[#FBF6EB] p-5"
                >
                  <CornerFlourish className="absolute top-1 left-1 h-6 w-6 opacity-70" />
                  <CornerFlourish className="absolute right-1 bottom-1 h-6 w-6 rotate-180 opacity-70" />
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5" aria-label={`Quality ${entry.qualityStars} of 5 stars`}>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            className={`h-4 w-4 ${
                              n <= entry.qualityStars
                                ? 'fill-[#D9AF52] text-[#C6932E]'
                                : 'text-[#D9AF52]/35'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#D9AF52]/55 bg-[#F4EAD3] px-2.5 py-0.5 text-[11px] font-medium text-[#4A0810]">
                        <span aria-hidden="true">😊</span> {faceMeta.label}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed italic text-[#4F382B]">
                      “{entry.comment}”
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#D9AF52]/35 pt-3 text-xs">
                    <div>
                      <p className="font-semibold text-[#3B261C]">{entry.name}</p>
                      <p className="text-[#6E5445]">{entry.eventType}</p>
                    </div>
                    <span className="text-[11px] text-[#8B715C]">{entry.submittedAt}</span>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Interactive Rate Our Service — Quality Stars & Satisfaction Smileys */}
        <LaceDividerBand label="Share Your Experience" className="my-12" />

        <div
          id="rate-experience"
          className="lace-ruffle-modal relative mx-auto max-w-3xl overflow-hidden rounded-3xl bg-[#FBF6EB] p-6 sm:p-10"
        >
          <FloralCornerSwirl position="tl" sizeClass="h-24 w-24 sm:h-32 sm:w-32" opacityClass="opacity-65" />
          <FloralCornerSwirl position="tr" sizeClass="h-24 w-24 sm:h-32 sm:w-32" opacityClass="opacity-65" />
          <FloralCornerSwirl position="bl" sizeClass="h-24 w-24 sm:h-32 sm:w-32" opacityClass="opacity-65" />
          <FloralCornerSwirl position="br" sizeClass="h-24 w-24 sm:h-32 sm:w-32" opacityClass="opacity-65" />

          <div className="relative z-10 text-center">
            <p className="font-script text-4xl leading-tight text-[#4A0810] sm:text-5xl">
              Rate Your Celebration
            </p>
            <p className="mt-1 text-xs text-[#6E5445] sm:text-sm">
              Tell us how we served you — select stars for culinary quality and a face for overall satisfaction.
            </p>

            {justSubmitted && (
              <div
                role="status"
                className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full border border-[#D9AF52] bg-[#F4EAD3] px-4 py-1.5 text-xs font-medium text-[#4A0810]"
              >
                <CheckCircle2 className="h-4 w-4 text-[#1E5B3A]" />
                Thank you! Your review has been lovingly added above.
              </div>
            )}

            <form onSubmit={handleSubmitReview} className="mt-7 space-y-6 text-left">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Stars for Quality */}
                <fieldset className="rounded-2xl border border-[#D9AF52]/45 bg-[#F4EAD3]/45 p-5 text-center">
                  <legend className="px-2 font-display text-sm font-semibold tracking-wide text-[#4A0810]">
                    Culinary &amp; Service Quality
                  </legend>
                  <div
                    className="mt-2 flex items-center justify-center gap-1.5"
                    role="radiogroup"
                    aria-label="Quality star rating"
                  >
                    {[1, 2, 3, 4, 5].map((starNum) => {
                      const filled = starNum <= activeStarPreview;
                      return (
                        <button
                          key={starNum}
                          type="button"
                          onClick={() => {
                            setQualityStars(starNum);
                            setJustSubmitted(false);
                          }}
                          onMouseEnter={() => setHoverStar(starNum)}
                          onMouseLeave={() => setHoverStar(null)}
                          aria-label={`Rate quality ${starNum} out of 5 stars`}
                          aria-pressed={qualityStars === starNum}
                          className="rounded-full p-1 transition-transform hover:scale-115 active:scale-95"
                        >
                          <Star
                            className={`h-8 w-8 transition-colors sm:h-9 sm:w-9 ${
                              filled
                                ? 'fill-[#E6BD5A] text-[#A97A1F] drop-shadow-[0_2px_4px_rgba(198,147,46,0.35)]'
                                : 'text-[#C9B38C]'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2 font-display text-sm italic text-[#73121E]">
                    {activeStarPreview}.0 · {QUALITY_LABELS[activeStarPreview]}
                  </p>
                </fieldset>

                {/* Smiley Faces for Satisfaction */}
                <fieldset className="rounded-2xl border border-[#D9AF52]/45 bg-[#F4EAD3]/45 p-5 text-center">
                  <legend className="px-2 font-display text-sm font-semibold tracking-wide text-[#4A0810]">
                    Guest Satisfaction
                  </legend>
                  <div
                    className="mt-2 flex items-center justify-center gap-1.5"
                    role="radiogroup"
                    aria-label="Overall satisfaction rating"
                  >
                    {SATISFACTION_FACES.map((face) => {
                      const active = satisfactionScore === face.score;
                      return (
                        <button
                          key={face.score}
                          type="button"
                          onClick={() => {
                            setSatisfactionScore(face.score);
                            setJustSubmitted(false);
                          }}
                          aria-label={`Satisfaction: ${face.label}`}
                          aria-pressed={active}
                          style={{ backgroundColor: active ? face.bgActive : 'transparent' }}
                          className={`flex flex-col items-center rounded-xl p-1 transition-all hover:scale-110 active:scale-95 ${
                            active ? 'ring-2 ring-[#C6932E]' : 'opacity-70 hover:opacity-100'
                          }`}
                        >
                          <SmileyFaceSvg
                            score={face.score}
                            active={active}
                            color={face.color}
                          />
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2 font-display text-sm italic text-[#73121E]">
                    {SATISFACTION_FACES.find((f) => f.score === satisfactionScore)?.label}
                  </p>
                </fieldset>
              </div>

              {/* Guest Info & Note */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="review-guest-name" className="block text-xs font-semibold text-[#4A0810]">
                    Your Name *
                  </label>
                  <input
                    id="review-guest-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    placeholder="e.g., Lady Isabella R."
                    className="mt-1 w-full rounded-lg border border-[#D9AF52] bg-white px-3.5 py-2.5 text-sm text-[#3B261C]"
                  />
                </div>
                <div>
                  <label htmlFor="review-event-type" className="block text-xs font-semibold text-[#4A0810]">
                    Event Celebrated
                  </label>
                  <select
                    id="review-event-type"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D9AF52] bg-white px-3.5 py-2.5 text-sm text-[#3B261C]"
                  >
                    <option value="Wedding Reception">Wedding Reception</option>
                    <option value="18th Debut Ball">18th Debut Ball</option>
                    <option value="Silver / Golden Anniversary">Silver / Golden Anniversary</option>
                    <option value="Corporate Gala">Corporate Gala</option>
                    <option value="Private Family Banquet">Private Family Banquet</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="review-comment" className="block text-xs font-semibold text-[#4A0810]">
                  Share a Brief Note (Optional)
                </label>
                <textarea
                  id="review-comment"
                  rows={2}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Favorite dishes, styling highlights, or moments you loved..."
                  className="mt-1 w-full rounded-lg border border-[#D9AF52] bg-white px-3.5 py-2 text-sm text-[#3B261C]"
                />
              </div>

              {errorMsg && <p className="text-center text-xs text-[#9B1B30]">{errorMsg}</p>}

              <div className="pt-1 text-center">
                <button
                  type="submit"
                  className="crimson-button inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 text-xs font-semibold tracking-wider uppercase transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Submit Rating &amp; Review
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
