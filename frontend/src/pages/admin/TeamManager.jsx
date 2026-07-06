import React, { useEffect, useState } from 'react';
import { managementAPI } from '../../services/api';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Textarea from '../../components/common/Textarea';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import ConfirmModal from '../../components/common/ConfirmModal';
import { Users, Edit, Plus, Trash2, User } from 'lucide-react';

const TeamManager = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Editor Form State
  const [editorOpen, setEditorOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [description, setDescription] = useState('');
  const [order, setOrder] = useState(0);
  const [contact, setContact] = useState('');
  const [image, setImage] = useState('');
  const [error, setError] = useState('');

  const fetchMembers = async () => {
    setLoading(true);
    try {
      const { data } = await managementAPI.getAll();
      setMembers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const openAddMode = () => {
    setEditId(null);
    setName('');
    setRole('');
    setDescription('');
    setOrder(members.length + 1);
    setContact('');
    setImage('');
    setError('');
    setEditorOpen(true);
  };

  const openEditMode = (member) => {
    setEditId(member._id);
    setName(member.name);
    setRole(member.role);
    setDescription(member.description || '');
    setOrder(member.order || 0);
    setContact(member.contact || '');
    setImage(member.image || '');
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
    if (!name || !role) {
      setError('Name and Role are required.');
      return;
    }

    const payload = { name, role, description, order: Number(order), contact, image };

    try {
      if (editId) {
        await managementAPI.update(editId, payload);
      } else {
        await managementAPI.create(payload);
      }
      setEditorOpen(false);
      fetchMembers();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving team member.');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await managementAPI.delete(deleteTarget);
      setDeleteTarget(null);
      fetchMembers();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading && members.length === 0) return <Loader size="medium" />;

  return (
    <div className="flex flex-col gap-6 text-left font-sans">
      <div className="flex justify-end">
        <Button onClick={openAddMode} className="flex items-center gap-2 text-sm font-bold border-none py-2.5 px-5">
          <Plus size={16} />
          <span>Add Committee Member</span>
        </Button>
      </div>

      <Card className="p-6 bg-white border border-stone-200">
        <h3 className="font-serif font-bold text-stone-850 text-lg border-b border-stone-100 pb-2 mb-4">
          Management Committee Members ({members.length})
        </h3>

        {members.length === 0 ? (
          <EmptyState message="No team members registered. Add one above." icon={Users} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm font-semibold">
              <thead>
                <tr className="border-b border-stone-200 text-stone-400 text-left">
                  <th className="pb-3 pr-4 w-16">Sort Order</th>
                  <th className="pb-3 pr-4 w-16">Photo</th>
                  <th className="pb-3 pr-4">Name</th>
                  <th className="pb-3 pr-4">Role</th>
                  <th className="pb-3 pr-4">Contact</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-medium">
                {members.map((m) => (
                  <tr key={m._id} className="hover:bg-stone-50/50">
                    <td className="py-3.5 pr-4 text-center text-stone-500 font-mono">
                      {m.order}
                    </td>
                    <td className="py-3.5 pr-4">
                      <div className="w-10 h-10 rounded-full bg-stone-100 overflow-hidden flex items-center justify-center text-stone-300">
                        {m.image ? (
                          <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
                        ) : (
                          <User size={18} />
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 pr-4 font-bold text-stone-800">{m.name}</td>
                    <td className="py-3.5 pr-4 text-saffron font-bold text-xs">{m.role}</td>
                    <td className="py-3.5 pr-4 text-stone-500 font-mono">{m.contact || '-'}</td>
                    <td className="py-3.5 text-right flex justify-end gap-2.5">
                      <button
                        onClick={() => openEditMode(m)}
                        className="p-1.5 text-stone-400 hover:text-saffron border border-stone-200 rounded hover:bg-white cursor-pointer bg-transparent"
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(m._id)}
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
              {editId ? 'Edit Committee Member' : 'Add Committee Member'}
            </h3>
            
            {error && (
              <div className="mb-4 p-3 bg-red-50 border-l-4 border-crimson text-crimson text-xs font-semibold rounded">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Full Name *"
                  placeholder="e.g. Ram Chandra Shastri"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <Input
                  label="Role/Position *"
                  placeholder="e.g. Head Priest"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Display Order (lowest first)"
                  type="number"
                  placeholder="e.g. 1"
                  value={order}
                  onChange={(e) => setOrder(e.target.value)}
                  required
                />
                <Input
                  label="Contact Phone (Optional)"
                  placeholder="e.g. +91-98765..."
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                />
              </div>

              <Textarea
                label="Short Bio / Description"
                placeholder="Briefly describe their service role..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
              />

              <div className="flex flex-col">
                <label className="text-sm font-semibold text-stone-700 mb-1">Profile Photo (Optional)</label>
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 rounded-full bg-stone-50 border border-stone-300 overflow-hidden flex items-center justify-center text-stone-350 shrink-0 relative">
                    {image ? (
                      <img src={image} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <User size={24} />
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

              <div className="pt-4 border-t border-stone-100 flex justify-end gap-3">
                <Button variant="secondary" onClick={() => setEditorOpen(false)} className="py-2 text-sm">
                  Cancel
                </Button>
                <Button type="submit" variant="primary" className="py-2 text-sm border-none">
                  {editId ? 'Save Changes' : 'Add Member'}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      <ConfirmModal
        isOpen={deleteTarget !== null}
        message="Are you sure you want to delete this committee member record?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default TeamManager;
