import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, ChevronLeft, ChevronRight, X } from 'lucide-react';
import galleryOpeningCeremony from '../../assets/images/gallery_opening_ceremony.webp';
import galleryCulturalKathak from '../../assets/images/gallery_cultural_kathak.webp';
import lucknowLandmarksBanner from '../../assets/images/lucknow_landmarks_banner.webp';
import galleryStadiumMegaGroup from '../../assets/gallery/gallery_stadium_mega_group.webp';
import galleryCricketSquadStadium from '../../assets/gallery/gallery_cricket_squad_stadium.webp';
import galleryTrophiesDelegates from '../../assets/gallery/gallery_trophies_delegates.webp';

const GALLERY_PREVIEW = [
  {
    title: 'All Participating Teams & Chapters',
    label: 'Meet Moments',
    src: galleryStadiumMegaGroup,
  },
  {
    title: 'Cricket Squad at Stadium Pavilion',
    label: 'Sports',
    src: galleryCricketSquadStadium,
  },
  {
    title: 'Championship Trophies & Delegates',
    label: 'Awards',
    src: galleryTrophiesDelegates,
  },
  {
    title: 'Grand Opening Ceremony',
    label: 'Ceremony',
    src: galleryOpeningCeremony,
  },
  {
    title: 'Awadhi Cultural Evening',
    label: 'Culture',
    src: galleryCulturalKathak,
  },
  {
    title: 'Lucknow Heritage',
    label: 'Host City',
    src: lucknowLandmarksBanner,
  },
];

export default function GalleryPreviewSection() {
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  const activeImage =
    activeImageIndex !== null ? GALLERY_PREVIEW[activeImageIndex] : null;

  useEffect(() => {
    if (activeImageIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setActiveImageIndex(null);
      if (event.key === 'ArrowRight') {
        setActiveImageIndex((current) => (current + 1) % GALLERY_PREVIEW.length);
      }
      if (event.key === 'ArrowLeft') {
        setActiveImageIndex(
          (current) =>
            (current - 1 + GALLERY_PREVIEW.length) % GALLERY_PREVIEW.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeImageIndex]);

  return (
    <section id="gallery" className="py-9 sm:py-12 bg-slate-100/70 border-b-2 border-slate-300">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-200 text-[#0F3D8C] text-[11px] font-bold uppercase tracking-widest shadow-sm">
            <Camera className="w-3.5 h-3.5 text-[#DC2626]" />
            <span>Official Media &amp; Moments</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-[48px] font-extrabold text-slate-900 leading-tight tracking-tight">
            Moments from the Sports Meet
          </h2>

          <div className="h-1.5 w-24 bg-gradient-to-r from-[#DC2626] to-[#0F3D8C] rounded-full mx-auto" />

          <p className="text-slate-600 text-xs sm:text-sm lg:text-base max-w-2xl mx-auto leading-relaxed">
            Explore the athletic energy, grand ceremonies, delegate fellowship,
            and royal cultural heritage of the 2nd ITPI National Sports Meet.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          {GALLERY_PREVIEW.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveImageIndex(index)}
              aria-label={`Open image: ${item.title}`}
              className="group relative aspect-[4/3] sm:aspect-[4/3] lg:aspect-[4/3] overflow-hidden bg-slate-900 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-[center_22%] transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </button>
          ))}
        </div>

        <div className="mt-8 sm:mt-10 text-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-[#0F3D8C] hover:bg-[#081A3A] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-blue-900/15 hover:-translate-y-0.5 transition-all"
          >
            <Camera className="w-4 h-4" />
            <span>View Full Photo Gallery</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {activeImage &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 backdrop-blur-xl p-3 sm:p-8"
            onClick={() => setActiveImageIndex(null)}
          >
            <button
              type="button"
              onClick={() => setActiveImageIndex(null)}
              aria-label="Close image"
              className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-[#DC2626] hover:bg-red-700 text-white shadow-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setActiveImageIndex(
                  (activeImageIndex - 1 + GALLERY_PREVIEW.length) %
                    GALLERY_PREVIEW.length
                );
              }}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/50 hover:bg-white text-white hover:text-black backdrop-blur-md transition-all shadow-lg cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setActiveImageIndex(
                  (activeImageIndex + 1) % GALLERY_PREVIEW.length
                );
              }}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/50 hover:bg-white text-white hover:text-black backdrop-blur-md transition-all shadow-lg cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div
              className="relative max-w-6xl w-full max-h-[90vh] flex items-center justify-center z-10"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={activeImage.src}
                alt={activeImage.title}
                className="max-h-[90vh] w-auto max-w-full object-contain shadow-2xl"
              />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
