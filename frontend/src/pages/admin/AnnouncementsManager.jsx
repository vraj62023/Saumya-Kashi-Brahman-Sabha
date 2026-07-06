import React, { useEffect, useState } from 'react';
import { announcementAPI } from '../../services/api';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import ConfirmModal from '../../components/common/ConfirmModal';
import { ToggleLeft, ToggleRight, Trash2, Megaphone } from 'lucide-react';

const AnnouncementsManager = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchAnnouncements = async () => {
    setLoading(true);
    try {
      const { data } = await announcementAPI.getAll();
      setAnnouncements(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!text) return;
    try {
      await announcementAPI.create({ text, isActive: true });
      setText('');
      fetchAnnouncements();
    } catch (err) {
      setError('Failed to create announcement');
    }
  };

  const handleToggle = async (id, currentStatus) => {
    try {
      await announcementAPI.update(id, { isActive: !currentStatus });
      fetchAnnouncements();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await announcementAPI.delete(deleteTarget);
      setDeleteTarget(null);
      fetchAnnouncements();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading && announcements.length === 0) return <Loader size="medium" />;

  return (
    <div className="flex flex-col gap-6 text-left">
      {/* Create Alert */}
      <Card className="p-6 bg-white border border-stone-200">
        <h3 className="font-serif font-bold text-stone-850 text-lg border-b border-stone-100 pb-2 mb-4">
          Add New Announcement (ticker text)
        </h3>
        {error && <p className="text-crimson text-xs mb-3 font-semibold">{error}</p>}
        <form onSubmit={handleAdd} className="flex gap-4 items-end">
          <Input
            label="Announcement Text (Hindi/English)"
            placeholder="e.g. 📢 यज्ञ उत्सव 12 जुलाई को शुरू हो रहा है"
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
            className="flex-grow"
          />
          <Button type="submit" variant="primary" className="py-2.5 px-6 shrink-0 text-sm font-bold border-none">
            Create
          </Button>
        </form>
      </Card>

      {/* List Panel */}
      <Card className="p-6 bg-white border border-stone-200">
        <h3 className="font-serif font-bold text-stone-850 text-lg border-b border-stone-100 pb-2 mb-4">
          Manage Announcements
        </h3>
        {announcements.length === 0 ? (
          <EmptyState message="No announcements found. Add one above." icon={Megaphone} />
        ) : (
          <div className="flex flex-col gap-3">
            {announcements.map((ann) => (
              <div
                key={ann._id}
                className="flex items-center justify-between p-4 bg-stone-50 rounded-lg border border-stone-200 text-sm font-semibold"
              >
                <span className="text-stone-700 max-w-xl font-sans">{ann.text}</span>
                <div className="flex items-center gap-4">
                  {/* Status Toggle */}
                  <button
                    onClick={() => handleToggle(ann._id, ann.isActive)}
                    className="p-1 text-stone-500 hover:text-stone-750 transition-colors border-none bg-transparent cursor-pointer font-sans"
                  >
                    {ann.isActive ? (
                      <span className="text-green-600 flex items-center gap-1.5 font-bold">
                        <ToggleRight size={28} /> Active
                      </span>
                    ) : (
                      <span className="text-stone-400 flex items-center gap-1.5 font-bold">
                        <ToggleLeft size={28} /> Inactive
                      </span>
                    )}
                  </button>

                  {/* Delete Button */}
                  <button
                    onClick={() => setDeleteTarget(ann._id)}
                    className="p-2 text-stone-400 hover:text-crimson transition-colors border border-stone-200 rounded-lg hover:bg-white cursor-pointer bg-transparent"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <ConfirmModal
        isOpen={deleteTarget !== null}
        message="Are you sure you want to delete this announcement?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default AnnouncementsManager;
