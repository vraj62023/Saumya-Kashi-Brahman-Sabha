import React, { useEffect, useState } from 'react';
import { galleryAPI, templeAPI } from '../../services/api';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import ConfirmModal from '../../components/common/ConfirmModal';
import { Image, Trash2, Link2, Plus, Check } from 'lucide-react';

const GalleryManager = () => {
  const [photos, setPhotos] = useState([]);
  const [googlePhotosUrl, setGooglePhotosUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Form State
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [photosRes, infoRes] = await Promise.all([
        galleryAPI.getAll(),
        templeAPI.getInfo()
      ]);
      setPhotos(photosRes.data);
      setGooglePhotosUrl(infoRes.data.googlePhotosUrl || '');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 1.5 * 1024 * 1024) {
        setError('Image file must be less than 1.5MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result);
        setError('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddPhoto = async (e) => {
    e.preventDefault();
    if (!imageUrl) {
      setError('Please choose a file to upload.');
      return;
    }
    try {
      await galleryAPI.create({ imageUrl, description });
      setImageUrl('');
      setDescription('');
      fetchData();
    } catch (err) {
      setError('Failed to upload image.');
    }
  };

  const handleSaveGooglePhotosUrl = async (e) => {
    e.preventDefault();
    setSaveSuccess(false);
    try {
      await templeAPI.updateInfo({ googlePhotosUrl });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await galleryAPI.delete(deleteTarget);
      setDeleteTarget(null);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading && photos.length === 0) return <Loader size="medium" />;

  return (
    <div className="flex flex-col gap-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Google Photos URL Panel */}
        <Card className="p-6 bg-white border border-stone-200">
          <h3 className="font-serif font-bold text-stone-850 text-lg border-b border-stone-100 pb-2 mb-4 flex items-center gap-2">
            <Link2 size={18} className="text-saffron" />
            <span>Google Photos Gallery Link</span>
          </h3>
          {saveSuccess && (
            <div className="mb-4 p-2.5 bg-green-50 border-l-4 border-green-600 text-green-800 text-xs font-semibold rounded flex items-center gap-1.5">
              <Check size={14} />
              <span>Link updated successfully!</span>
            </div>
          )}
          <form onSubmit={handleSaveGooglePhotosUrl} className="flex flex-col gap-4">
            <Input
              label="Shared Google Photos Album URL"
              placeholder="e.g. https://photos.app.goo.gl/..."
              value={googlePhotosUrl}
              onChange={(e) => setGooglePhotosUrl(e.target.value)}
              required
            />
            <div className="flex justify-end">
              <Button type="submit" variant="primary" className="py-2 px-5 text-xs font-bold border-none">
                Update Link
              </Button>
            </div>
          </form>
        </Card>

        {/* Upload Featured Photo Panel */}
        <Card className="p-6 bg-white border border-stone-200">
          <h3 className="font-serif font-bold text-stone-850 text-lg border-b border-stone-100 pb-2 mb-4 flex items-center gap-2">
            <Plus size={18} className="text-saffron" />
            <span>Add Featured Preview Photo</span>
          </h3>
          {error && <p className="text-crimson text-xs mb-3 font-semibold">{error}</p>}
          <form onSubmit={handleAddPhoto} className="flex flex-col gap-4">
            <div className="flex gap-4 items-center">
              <div className="w-16 h-12 bg-stone-50 border border-stone-300 rounded overflow-hidden flex items-center justify-center text-stone-350 shrink-0 relative">
                {imageUrl ? (
                  <img src={imageUrl} alt="Upload Preview" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-xs text-stone-300">No img</span>
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="text-xs text-stone-505 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-saffron/10 file:text-saffron hover:file:bg-saffron/20 cursor-pointer"
              />
            </div>
            <Input
              label="Photo Description"
              placeholder="e.g. Daily Shringar Darshan"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <div className="flex justify-end">
              <Button type="submit" variant="primary" className="py-2 px-5 text-xs font-bold border-none">
                Upload Photo
              </Button>
            </div>
          </form>
        </Card>
      </div>

      {/* Featured Preview list */}
      <Card className="p-6 bg-white border border-stone-200">
        <h3 className="font-serif font-bold text-stone-850 text-lg border-b border-stone-100 pb-2 mb-4">
          Featured Preview Photos ({photos.length})
        </h3>
        
        {photos.length === 0 ? (
          <EmptyState message="No featured photos uploaded yet. Add one above." icon={Image} />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {photos.map((photo) => (
              <div key={photo._id} className="relative aspect-video rounded-lg overflow-hidden group border border-stone-200 bg-stone-50">
                <img
                  src={photo.imageUrl}
                  alt={photo.description || 'Darshan'}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-3 text-white text-center">
                  <p className="text-[10px] line-clamp-2 leading-snug mb-2 font-medium">
                    {photo.description || 'No description'}
                  </p>
                  <button
                    onClick={() => setDeleteTarget(photo._id)}
                    className="p-1.5 bg-red-600 hover:bg-red-700 text-white rounded transition-colors cursor-pointer border-none"
                    title="Delete Image"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <ConfirmModal
        isOpen={deleteTarget !== null}
        message="Are you sure you want to delete this featured photo preview?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default GalleryManager;
