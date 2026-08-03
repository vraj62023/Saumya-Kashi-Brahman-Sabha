import React, { useEffect, useState } from 'react';
import { templeAPI } from '../../services/api';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const AboutPreview = () => {
  const [loading, setLoading] = useState(false);

  const [titleEn, setTitleEn] = useState('');
  const [titleHi, setTitleHi] = useState('');

  const [descriptionEn, setDescriptionEn] = useState('');
  const [descriptionHi, setDescriptionHi] = useState('');

  const [quoteEn, setQuoteEn] = useState('');
  const [quoteHi, setQuoteHi] = useState('');

  const [points, setPoints] = useState([
    { en: '', hi: '' },
    { en: '', hi: '' },
    { en: '', hi: '' },
    { en: '', hi: '' },
  ]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await templeAPI.getInfo();

        const data =
          res.data?.aboutPage?.homePreview;

        if (!data) return;

        setTitleEn(data.titleEn || '');
        setTitleHi(data.titleHi || '');

        setDescriptionEn(data.descriptionEn || '');
        setDescriptionHi(data.descriptionHi || '');

        setQuoteEn(data.quoteEn || '');
        setQuoteHi(data.quoteHi || '');

        if (data.points?.length) {
          setPoints(data.points);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, []);

  const updatePoint = (index, field, value) => {
    const updated = [...points];
    updated[index][field] = value;
    setPoints(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await templeAPI.updateInfo({
        aboutPage: {
          homePreview: {
            titleEn,
            titleHi,
            descriptionEn,
            descriptionHi,
            quoteEn,
            quoteHi,
            points,
          },
        },
      });

      alert('Home Preview Updated Successfully');
    } catch (err) {
      console.error(err);
      alert('Failed to save');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold mb-6">
        Home About Preview
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <Input
          label="Title (English)"
          value={titleEn}
          onChange={(e) =>
            setTitleEn(e.target.value)
          }
        />

        <Input
          label="Title (Hindi)"
          value={titleHi}
          onChange={(e) =>
            setTitleHi(e.target.value)
          }
        />

        <div>
          <label className="block mb-2 font-medium">
            Description (English)
          </label>

          <textarea
            rows={4}
            value={descriptionEn}
            onChange={(e) =>
              setDescriptionEn(e.target.value)
            }
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Description (Hindi)
          </label>

          <textarea
            rows={4}
            value={descriptionHi}
            onChange={(e) =>
              setDescriptionHi(e.target.value)
            }
            className="w-full border rounded-lg p-3"
          />
        </div>

        <Input
          label="Quote (English)"
          value={quoteEn}
          onChange={(e) =>
            setQuoteEn(e.target.value)
          }
        />

        <Input
          label="Quote (Hindi)"
          value={quoteHi}
          onChange={(e) =>
            setQuoteHi(e.target.value)
          }
        />

        <h3 className="font-semibold pt-4">
          Bullet Points
        </h3>

        {points.map((point, index) => (
          <div
            key={index}
            className="grid md:grid-cols-2 gap-4"
          >
            <Input
              label={`Point ${index + 1} (EN)`}
              value={point.en}
              onChange={(e) =>
                updatePoint(
                  index,
                  'en',
                  e.target.value
                )
              }
            />

            <Input
              label={`Point ${index + 1} (HI)`}
              value={point.hi}
              onChange={(e) =>
                updatePoint(
                  index,
                  'hi',
                  e.target.value
                )
              }
            />
          </div>
        ))}

        <Button
          type="submit"
          variant="primary"
          disabled={loading}
        >
          {loading
            ? 'Saving...'
            : 'Save Home Preview'}
        </Button>
      </form>
    </Card>
  );
};

export default AboutPreview;