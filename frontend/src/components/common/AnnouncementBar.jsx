import React, { useEffect, useState } from 'react';
import { announcementAPI } from '../../services/api';

const AnnouncementBar = () => {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const { data } = await announcementAPI.getActive();
        setAnnouncements(data);
      } catch (err) {
        console.error('Failed to load announcements', err);
      }
    };
    fetchAnnouncements();
  }, []);

  if (announcements.length === 0) return null;

  return (
    <div className="bg-crimson text-cream-light py-2 overflow-hidden relative w-full border-b border-brass/20 z-40 text-sm font-semibold select-none shadow-sm">
      <div className="flex animate-marquee whitespace-nowrap gap-12">
        {announcements.map((ann, idx) => (
          <span key={ann._id || idx} className="inline-block mx-4">
            {ann.text}
          </span>
        ))}
        {/* Duplicate list for continuous infinite wrap */}
        {announcements.map((ann, idx) => (
          <span key={`dup-${ann._id || idx}`} className="inline-block mx-4 font-serif">
            {ann.text}
          </span>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementBar;
