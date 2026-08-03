import React, { useEffect, useState } from 'react';
import { templeAPI } from '../../services/api';

import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';

const AboutManager = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    historyEn: '',
    historyHi: '',
    missionEn: '',
    missionHi: '',
    visionEn: '',
    visionHi: '',
    objectives: [],
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await templeAPI.getInfo();

        setFormData({
          historyEn: res.data.aboutPage?.historyEn || '',
          historyHi: res.data.aboutPage?.historyHi || '',
          missionEn: res.data.aboutPage?.missionEn || '',
          missionHi: res.data.aboutPage?.missionHi || '',
          visionEn: res.data.aboutPage?.visionEn || '',
          visionHi: res.data.aboutPage?.visionHi || '',
          objectives: res.data.aboutPage?.objectives || [],
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const addObjective = () => {
    setFormData((prev) => ({
      ...prev,
      objectives: [
        ...prev.objectives,
        {
          icon: '🌸',
          titleEn: '',
          titleHi: '',
          descriptionEn: '',
          descriptionHi: '',
        },
      ],
    }));
  };

  const removeObjective = (index) => {
    setFormData((prev) => ({
      ...prev,
      objectives: prev.objectives.filter((_, i) => i !== index),
    }));
  };

  const updateObjective = (index, field, value) => {
    const updated = [...formData.objectives];

    updated[index] = {
      ...updated[index],
      [field]: value,
    };

    setFormData((prev) => ({
      ...prev,
      objectives: updated,
    }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      await templeAPI.updateInfo({
        aboutPage: formData,
      });

      alert('About page updated successfully!');
    } catch (err) {
      console.error(err);
      alert('Failed to update about page');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader size="medium" />;

  return (
    <div className="flex flex-col gap-6">

      {/* History */}
      <Card className="p-6">
        <h3 className="font-bold text-lg mb-4">
          Organization Introduction
        </h3>

        <div className="grid md:grid-cols-2 gap-4">

          <div>
            <label className="block mb-2 font-medium">
              History / Introduction (English)
            </label>

            <textarea
              rows={8}
              className="w-full border rounded-lg p-3"
              value={formData.historyEn}
              onChange={(e) =>
                handleChange('historyEn', e.target.value)
              }
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              History / Introduction (Hindi)
            </label>

            <textarea
              rows={8}
              className="w-full border rounded-lg p-3"
              value={formData.historyHi}
              onChange={(e) =>
                handleChange('historyHi', e.target.value)
              }
            />
          </div>

        </div>
      </Card>

      {/* Mission */}
      <Card className="p-6">
        <h3 className="font-bold text-lg mb-4">
          Mission
        </h3>

        <div className="grid md:grid-cols-2 gap-4">

          <textarea
            rows={6}
            className="w-full border rounded-lg p-3"
            placeholder="Mission (English)"
            value={formData.missionEn}
            onChange={(e) =>
              handleChange('missionEn', e.target.value)
            }
          />

          <textarea
            rows={6}
            className="w-full border rounded-lg p-3"
            placeholder="Mission (Hindi)"
            value={formData.missionHi}
            onChange={(e) =>
              handleChange('missionHi', e.target.value)
            }
          />

        </div>
      </Card>

      {/* Vision */}
      <Card className="p-6">
        <h3 className="font-bold text-lg mb-4">
          Vision
        </h3>

        <div className="grid md:grid-cols-2 gap-4">

          <textarea
            rows={6}
            className="w-full border rounded-lg p-3"
            placeholder="Vision (English)"
            value={formData.visionEn}
            onChange={(e) =>
              handleChange('visionEn', e.target.value)
            }
          />

          <textarea
            rows={6}
            className="w-full border rounded-lg p-3"
            placeholder="Vision (Hindi)"
            value={formData.visionHi}
            onChange={(e) =>
              handleChange('visionHi', e.target.value)
            }
          />

        </div>
      </Card>

      {/* Objectives */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg">
            Objectives
          </h3>

          <Button
            type="button"
            variant="secondary"
            onClick={addObjective}
          >
            + Add Objective
          </Button>
        </div>

        <div className="flex flex-col gap-6">

          {formData.objectives.map((objective, index) => (
            <div
              key={index}
              className="border rounded-xl p-4 bg-stone-50"
            >
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-semibold">
                  Objective #{index + 1}
                </h4>

                <button
                  type="button"
                  onClick={() => removeObjective(index)}
                  className="text-red-600 text-sm"
                >
                  Remove
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-4">

                <input
                  className="border rounded-lg p-3"
                  placeholder="Icon (🌸)"
                  value={objective.icon}
                  onChange={(e) =>
                    updateObjective(
                      index,
                      'icon',
                      e.target.value
                    )
                  }
                />

                <div></div>

                <input
                  className="border rounded-lg p-3"
                  placeholder="Title English"
                  value={objective.titleEn}
                  onChange={(e) =>
                    updateObjective(
                      index,
                      'titleEn',
                      e.target.value
                    )
                  }
                />

                <input
                  className="border rounded-lg p-3"
                  placeholder="Title Hindi"
                  value={objective.titleHi}
                  onChange={(e) =>
                    updateObjective(
                      index,
                      'titleHi',
                      e.target.value
                    )
                  }
                />

                <textarea
                  rows={4}
                  className="border rounded-lg p-3"
                  placeholder="Description English"
                  value={objective.descriptionEn}
                  onChange={(e) =>
                    updateObjective(
                      index,
                      'descriptionEn',
                      e.target.value
                    )
                  }
                />

                <textarea
                  rows={4}
                  className="border rounded-lg p-3"
                  placeholder="Description Hindi"
                  value={objective.descriptionHi}
                  onChange={(e) =>
                    updateObjective(
                      index,
                      'descriptionHi',
                      e.target.value
                    )
                  }
                />

              </div>
            </div>
          ))}

        </div>
      </Card>

      <div className="flex justify-end">
        <Button
          onClick={handleSave}
          variant="primary"
          disabled={saving}
        >
          {saving ? 'Saving...' : 'Save About Page'}
        </Button>
      </div>

    </div>
  );
};

export default AboutManager;