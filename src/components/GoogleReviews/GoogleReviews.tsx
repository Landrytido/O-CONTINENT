import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Quote, Star } from "lucide-react";

// Avis publics tirés de la fiche Google Maps « O Contineng » (4,9 / 5, 39 avis).
// À mettre à jour de temps en temps depuis la fiche.
const GOOGLE_PLACE_URL =
  "https://www.google.com/maps/place/O+Contineng/@50.8238942,4.2954994,17z/data=!3m1!4b1!4m6!3m5!1s0x47c3c7ee80ca9dbd:0xac68d9056c1e33c1!8m2!3d50.8238942!4d4.2954994";

const RATING = "4,9";
const REVIEW_COUNT = 39;

const reviews = [
  {
    author: "Alpha",
    text: "Je recommande à 100%. J'y suis venu une dizaine de fois et toujours satisfait ❤️",
  },
  {
    author: "Pactolx",
    text: "J'ai aimé, bonne ambiance très conviviale, la nourriture très bonne.",
  },
  {
    author: "Eloise C.",
    badge: "Local Guide",
    text: "De passage en Belgique je voulais manger un bon poisson à la camerounaise. Je me suis rendue à O Contineng et j'ai beaucoup aimé, c'était très bon, le cadre est beau, propre, le temps d'attente un peu long mais ça vaut le coup, et surtout il y avait de la bonne musique. Vraiment je recommande.",
  },
];

const translations = {
  fr: {
    title: "Ce que disent nos clients",
    subtitle: "Avis publiés sur Google",
    count: `${RATING}/5 · ${REVIEW_COUNT} avis Google`,
    seeAll: "Voir tous les avis sur Google",
  },
  en: {
    title: "What our guests say",
    subtitle: "Reviews published on Google",
    count: `${RATING}/5 · ${REVIEW_COUNT} Google reviews`,
    seeAll: "See all reviews on Google",
  },
};

interface GoogleReviewsProps {
  language?: "fr" | "en";
}

const GoogleReviews: React.FC<GoogleReviewsProps> = ({ language = "fr" }) => {
  const t = translations[language];

  return (
    <section
      id="reviews"
      className="relative py-16 bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2
            className="text-3xl md:text-4xl font-bold text-yellow-400 mb-3"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            {t.title}
          </h2>
          <p className="text-gray-300" style={{ fontFamily: "Inter, sans-serif" }}>
            {t.subtitle}
          </p>
          <div
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10"
            aria-label={t.count}
          >
            <span className="flex" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 text-yellow-400 fill-yellow-400"
                />
              ))}
            </span>
            <span className="text-sm font-medium">{t.count}</span>
          </div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          {reviews.map((review, index) => (
            <motion.figure
              key={review.author}
              className={`relative p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm flex flex-col ${
                review.text.length > 150 ? "md:row-span-2 md:col-start-2 md:row-start-1" : ""
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Quote
                className="w-6 h-6 text-yellow-400/60 mb-3"
                aria-hidden="true"
              />
              <blockquote
                className="text-gray-100 text-[15px] leading-relaxed not-italic flex-1"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                « {review.text} »
              </blockquote>
              <figcaption className="mt-4 text-sm text-yellow-400 font-semibold">
                {review.author}
                {review.badge && (
                  <span className="ml-2 text-xs font-normal text-gray-400">
                    · {review.badge}
                  </span>
                )}
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={GOOGLE_PLACE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-semibold hover:shadow-lg hover:shadow-yellow-400/25 transition-all"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            {t.seeAll}
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default GoogleReviews;
