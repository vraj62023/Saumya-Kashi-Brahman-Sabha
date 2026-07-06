import React, { useEffect, useState } from 'react';
import { galleryAPI, templeAPI } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import SectionTitle from '../common/SectionTitle';
import Card from '../common/Card';
import Loader from '../common/Loader';
import ImageModal from '../common/ImageModal';
import { ArrowRight, Image as ImageIcon } from 'lucide-react';

const GalleryPreview = () => {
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
        setPhotos(photosRes.data.slice(0, 4));
        setGooglePhotosUrl(infoRes.data.googlePhotosUrl || 'https://photos.google.com');
      } catch (err) {
        console.error('Failed to load gallery preview', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Loader size="small" />;

  return (
    <section className="py-10 border-b border-stone-250/20">
      <SectionTitle
        title={t('galleryTitle')}
        subtitle={lang === 'hi' ? 'दर्शन एवं झलकियां' : 'Darshan & Highlights'}
      />
      
      {photos.length === 0 ? (
        <div className="text-center text-stone-500 py-6 font-serif italic text-sm">
          {t('noPhotos')}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {photos.map((photo) => (
            <Card
              key={photo._id}
              onClick={() => setSelectedPhoto(photo)}
              className="group aspect-video relative overflow-hidden bg-stone-100 hover:shadow-md cursor-pointer border border-stone-200"
            >
              <img
                src={photo.imageUrl}
                alt={photo.description || 'Mandir Darshan'}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-all duration-200 flex items-center justify-center text-white text-xs font-semibold">
                <ImageIcon size={20} />
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Button redirecting to Google Photos */}
      <div className="text-center">
        <a
          href={googlePhotosUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-saffron to-amber-600 hover:from-saffron-dark hover:to-saffron text-white rounded-lg font-bold shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 border-none cursor-pointer text-sm font-sans"
        >
          <span>{t('fullGalleryBtn')}</span>
          <ArrowRight size={16} />
        </a>
      </div>

      <ImageModal
        isOpen={selectedPhoto !== null}
        imageUrl={selectedPhoto?.imageUrl}
        description={selectedPhoto?.description}
        onClose={() => setSelectedPhoto(null)}
      />
    </section>
  );
};

export default GalleryPreview;
