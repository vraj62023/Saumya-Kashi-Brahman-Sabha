import mongoose from 'mongoose';

const templeInfoSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    default: 'Shri Radha Krishna Mandir, Uttarkashi',
  },
  aartiTimings: {
    morning: {
      type: String,
      default: '6:00 AM',
    },
    evening: {
      type: String,
      default: '6:30 PM',
    },
  },
  address: {
    type: String,
    default: 'Ganga Marg, Bhatwari Road, Uttarkashi, Uttarakhand 249193',
  },
  mapCoordinatesUrl: {
    type: String,
    default: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3419.0436940026244!2d78.44199999999999!3d30.728999999999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3908ea3fa595e865%3A0xe5068cfbb182f2f!2sKashi%20Vishwanath%20Temple!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin',
  },
  googlePhotosUrl: {
    type: String,
    default: 'https://photos.google.com',
  },
  phone: {
    type: String,
    default: '+91-9876543210',
  },
  email: {
    type: String,
    default: 'info@uttarkashimandir.org',
  },
  aboutPage: {
    historyEn: {
      type: String,
      default: '',
    },
    historyHi: {
      type: String,
      default: '',
    },

    missionEn: {
      type: String,
      default: '',
    },
    missionHi: {
      type: String,
      default: '',
    },

    visionEn: {
      type: String,
      default: '',
    },
    visionHi: {
      type: String,
      default: '',
    },

    objectives: [
      {
        icon: {
          type: String,
          default: '🌸',
        },

        titleEn: String,
        titleHi: String,

        descriptionEn: String,
        descriptionHi: String,
      }
    ],
      homePreview: {
    titleEn: {
      type: String,
      default: 'Sanatan Dharma & Culture',
    },
    titleHi: {
      type: String,
      default: 'सनातन धर्म एवं संस्कृति',
    },

    descriptionEn: {
      type: String,
      default: '',
    },

    descriptionHi: {
      type: String,
      default: '',
    },

    quoteEn: {
      type: String,
      default: '',
    },

    quoteHi: {
      type: String,
      default: '',
    },

    points: [
      {
        en: String,
        hi: String,
      }
    ]
  }
  },

},
  {
    timestamps: true,
  });

const TempleInfo = mongoose.model('TempleInfo', templeInfoSchema);
export default TempleInfo;
