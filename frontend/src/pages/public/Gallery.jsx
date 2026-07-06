import React, { useEffect, useState } from 'react';
import { galleryAPI, templeAPI } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import PageBanner from '../../components/common/PageBanner';
import Card from '../../components/common/Card';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import ImageModal from '../../components/common/ImageModal';
import { Image as ImageIcon } from 'lucide-react';
import bg3 from '../../assets/bg3.avif';

const GalleryPage = () => {
  const { lang, t } = useLanguage();
  const [photos, setPhotos] = useState([]);
  const [googlePhotosUrl, setGooglePhotosUrl] = useState('https://photos.google.com');
  const [loading, setLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [photosRes, infoRes] = await Promise.all([
          galleryAPI.getAll(),
          templeAPI.getInfo()
        ]);
        setPhotos(photosRes.data);
        setGooglePhotosUrl(infoRes.data.googlePhotosUrl || 'https://photos.google.com');
      } catch (err) {
        console.error('Failed to load gallery', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Loader size="large" />;

  return (
    <div className="py-4 text-center">
      <PageBanner
        title={t('galleryTitle')}
        description={t('galDesc')}
        bgImage={bg3}
      />

      {/* Google Photos Redirect Banner */}
      <div className="max-w-2xl mx-auto mb-10 text-stone-600 font-sans text-sm md:text-base leading-relaxed px-4 text-center">
        <p className="mb-4">
          {t('galPhotosDesc')}
        </p>
        <div className="mt-6">
          <a
            href={googlePhotosUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-saffron to-amber-600 hover:from-saffron-dark hover:to-saffron text-white rounded-lg font-bold shadow-lg hover:shadow-saffron/30 transition-all duration-200 hover:-translate-y-0.5 border-none cursor-pointer text-sm font-sans"
          >
            <span>{t('galCompleteBtn')} ↗</span>
          </a>
        </div>
      </div>

      <div className="border-t border-stone-250/20 pt-10">
        <h3 className="font-serif font-bold text-stone-850 text-2xl mb-8">
          {t('galHighlights')}
        </h3>

        {photos.length === 0 ? (
          <EmptyState message={t('noPhotos')} icon={ImageIcon} />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto px-4">
            {photos.map((photo) => (
              <Card
                key={photo._id}
                onClick={() => setSelectedPhoto(photo)}
                className="group aspect-video relative overflow-hidden bg-stone-100 border border-stone-200"
              >
                <img
                  src={photo.imageUrl}
                  alt={photo.description || 'Mandir Darshan'}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-all duration-200 flex flex-col items-center justify-center text-white p-3 cursor-pointer">
                  <ImageIcon size={22} className="mb-2" />
                  <span className="text-[10px] md:text-xs text-center font-medium line-clamp-2 leading-snug font-sans">
                    {photo.description}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <ImageModal
        isOpen={selectedPhoto !== null}
        imageUrl={selectedPhoto?.imageUrl}
        description={selectedPhoto?.description}
        onClose={() => setSelectedPhoto(null)}
      />
    </div>
  );
};

export default GalleryPage;
