import React, { useEffect, useState } from 'react';
import { eventAPI } from '../../services/api';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Textarea from '../../components/common/Textarea';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import ConfirmModal from '../../components/common/ConfirmModal';
import { CalendarCheck, Edit, Plus, Trash2 } from 'lucide-react';

const EventsManager = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  
  // Editor State
  const [editorOpen, setEditorOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [type, setType] = useState('festival');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [error, setError] = useState('');

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const { data } = await eventAPI.getAll();
      setEvents(data.sort((a, b) => new Date(a.date) - new Date(b.date)));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const openAddMode = () => {
    setEditId(null);
    setTitle('');
    setDate('');
    setType('festival');
    setDescription('');
    setImage('');
    setError('');
    setEditorOpen(true);
  };

  const openEditMode = (event) => {
    setEditId(event._id);
    setTitle(event.title);
    const formattedDate = new Date(event.date).toISOString().split('T')[0];
    setDate(formattedDate);
    setType(event.type);
    setDescription(event.description || '');
    setImage(event.image || '');
    setError('');
    setEditorOpen(true);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 1.5 * 1024 * 1024) {
        setError('Image file must be less than 1.5MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !date || !type) {
      setError('Please fill in all required fields.');
      return;
    }

    const eventPayload = { title, date, type, description, image };

    try {
      if (editId) {
        await eventAPI.update(editId, eventPayload);
      } else {
        await eventAPI.create(eventPayload);
      }
      setEditorOpen(false);
      fetchEvents();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving event.');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await eventAPI.delete(deleteTarget);
      setDeleteTarget(null);
      fetchEvents();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading && events.length === 0) return <Loader size="medium" />;

  return (
    <div className="flex flex-col gap-6 text-left">
      <div className="flex justify-end">
        <Button onClick={openAddMode} className="flex items-center gap-2 text-sm font-bold border-none py-2.5 px-5">
          <Plus size={16} />
          <span>Add New Event / Fast</span>
        </Button>
      </div>

      <Card className="p-6 bg-white border border-stone-200">
        <h3 className="font-serif font-bold text-stone-850 text-lg border-b border-stone-100 pb-2 mb-4">
          All Calendar Events ({events.length})
        </h3>
        
        {events.length === 0 ? (
          <EmptyState message="No events recorded. Create one above." icon={CalendarCheck} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm font-semibold">
              <thead>
                <tr className="border-b border-stone-200 text-stone-400 text-left font-sans">
                  <th className="pb-3 pr-4">Event Date</th>
                  <th className="pb-3 pr-4">Title</th>
                  <th className="pb-3 pr-4">Type</th>
                  <th className="pb-3 pr-4">Description</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-medium font-sans">
                {events.map((ev) => (
                  <tr key={ev._id} className="hover:bg-stone-50/50">
                    <td className="py-3.5 pr-4 text-stone-600 font-mono">
                      {new Date(ev.date).toLocaleDateString('en-GB')}
                    </td>
                    <td className="py-3.5 pr-4 font-bold text-stone-800 font-serif text-base">{ev.title}</td>
                    <td className="py-3.5 pr-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider
                        ${ev.type === 'fasting' ? 'bg-saffron/10 text-saffron' : ev.type === 'festival' ? 'bg-brass/10 text-brass-dark' : 'bg-red-50 text-crimson'}
                      `}>
                        {ev.type}
                      </span>
                    </td>
                    <td className="py-3.5 pr-4 text-stone-500 max-w-[200px] truncate">
                      {ev.description}
                    </td>
                    <td className="py-3.5 text-right flex justify-end gap-2.5">
                      <button
                        onClick={() => openEditMode(ev)}
                        className="p-1.5 text-stone-400 hover:text-saffron border border-stone-200 rounded hover:bg-white cursor-pointer bg-transparent"
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(ev._id)}
                        className="p-1.5 text-stone-400 hover:text-crimson border border-stone-200 rounded hover:bg-white cursor-pointer bg-transparent"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Editor Modal */}
      {editorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <Card className="bg-white rounded-xl shadow-xl border border-stone-200 max-w-lg w-full p-6 transform transition-all max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold font-serif text-stone-800 border-b border-stone-100 pb-2.5 mb-4">
              {editId ? 'Edit Calendar Event' : 'Create Calendar Event'}
            </h3>
            
            {error && (
              <div className="mb-4 p-3 bg-red-50 border-l-4 border-crimson text-crimson text-xs font-semibold rounded">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Event Title"
                  placeholder="e.g. Mohini Ekadashi"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
                <Input
                  label="Event Date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-semibold text-stone-700 mb-1">Event Type *</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border-2 border-stone-200 focus:border-saffron focus:ring-1 focus:ring-saffron bg-white text-stone-850 text-sm font-semibold outline-none"
                >
                  <option value="festival">Festival (उत्सव)</option>
                  <option value="fasting">Fasting (व्रत/एकादशी)</option>
                  <option value="special_puja">Special Puja (विशेष पूजा)</option>
                </select>
              </div>

              <Textarea
                label="Event Description"
                placeholder="Enter event/fast timings or importance..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
              />

              <div className="flex flex-col">
                <label className="text-sm font-semibold text-stone-700 mb-1">Event Photo (Optional)</label>
                <div className="flex gap-4 items-center">
                  <div className="w-16 h-12 bg-stone-50 border border-stone-300 rounded overflow-hidden flex items-center justify-center text-stone-350 shrink-0 relative">
                    {image ? (
                      <img src={image} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-xs text-stone-300 font-sans">No img</span>
                    )}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="text-xs text-stone-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-saffron/10 file:text-saffron hover:file:bg-saffron/20 cursor-pointer"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-stone-100 flex justify-end gap-3 font-sans">
                <Button variant="secondary" onClick={() => setEditorOpen(false)} className="py-2 text-sm">
                  Cancel
                </Button>
                <Button type="submit" variant="primary" className="py-2 text-sm border-none">
                  {editId ? 'Save Changes' : 'Create Event'}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      <ConfirmModal
        isOpen={deleteTarget !== null}
        message="Are you sure you want to delete this calendar event?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default EventsManager;
