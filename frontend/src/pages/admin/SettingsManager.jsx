import React, { useEffect, useState } from 'react';
import { templeAPI } from '../../services/api';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Textarea from '../../components/common/Textarea';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import { Check, ShieldCheck, Landmark, Clock } from 'lucide-react';

const SettingsManager = () => {
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Temple Info
  const [name, setName] = useState('');
  const [aartiMorning, setAartiMorning] = useState('');
  const [aartiEvening, setAartiEvening] = useState('');
  const [address, setAddress] = useState('');
  const [mapCoordinatesUrl, setMapCoordinatesUrl] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  // Donation Settings
  const [upiId, setUpiId] = useState('');
  const [qrImageUrl, setQrImageUrl] = useState('');
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [ifscCode, setIfscCode] = useState('');
  const [accountHolderName, setAccountHolderName] = useState('');
  const [currentYagyaDescription, setCurrentYagyaDescription] = useState('');

  const fetchSettings = async () => {
    setLoading(true);
    try {
      const [infoRes, donRes] = await Promise.all([
        templeAPI.getInfo(),
        templeAPI.getDonation()
      ]);

      const info = infoRes.data;
      setName(info.name);
      setAartiMorning(info.aartiTimings.morning);
      setAartiEvening(info.aartiTimings.evening);
      setAddress(info.address);
      setMapCoordinatesUrl(info.mapCoordinatesUrl);
      setPhone(info.phone || '');
      setEmail(info.email || '');

      const don = donRes.data;
      setUpiId(don.upiId);
      setQrImageUrl(don.qrImageUrl || '');
      setBankName(don.bankName);
      setAccountNumber(don.accountNumber);
      setIfscCode(don.ifscCode);
      setAccountHolderName(don.accountHolderName);
      setCurrentYagyaDescription(don.currentYagyaDescription);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch configurations.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleQRChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 1.5 * 1024 * 1024) {
        setError('QR Code image must be less than 1.5MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setQrImageUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError('');

    try {
      await Promise.all([
        templeAPI.updateInfo({
          name,
          aartiTimings: { morning: aartiMorning, evening: aartiEvening },
          address,
          mapCoordinatesUrl,
          phone,
          email
        }),
        templeAPI.updateDonation({
          upiId,
          qrImageUrl,
          bankName,
          accountNumber,
          ifscCode,
          accountHolderName,
          currentYagyaDescription
        })
      ]);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
      fetchSettings();
    } catch (err) {
      console.error(err);
      setError('Failed to save settings.');
      setLoading(false);
    }
  };

  if (loading && !name) return <Loader size="medium" />;

  return (
    <div className="flex flex-col gap-6 text-left font-sans">
      {success && (
        <div className="p-4 bg-green-50 border-l-4 border-green-600 text-green-800 text-sm font-semibold rounded flex items-center gap-2">
          <Check size={18} />
          <span>All configurations saved successfully!</span>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border-l-4 border-crimson text-crimson text-sm font-semibold rounded">
          {error}
        </div>
      )}

      <form onSubmit={handleSave} className="flex flex-col gap-6">
        {/* Temple General */}
        <Card className="p-6 bg-white border border-stone-200">
          <h3 className="font-serif font-bold text-stone-850 text-lg border-b border-stone-100 pb-2.5 mb-5 flex items-center gap-2">
            <Clock size={18} className="text-saffron" />
            <span>General Temple & Aarti Settings</span>
          </h3>
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Temple Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <Input
                label="Morning Aarti Time"
                placeholder="e.g. 6:00 AM"
                value={aartiMorning}
                onChange={(e) => setAartiMorning(e.target.value)}
                required
              />
              <Input
                label="Evening Aarti Time"
                placeholder="e.g. 6:30 PM"
                value={aartiEvening}
                onChange={(e) => setAartiEvening(e.target.value)}
                required
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Contact Phone"
                placeholder="e.g. +91-9876543210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
              <Input
                label="Contact Email"
                placeholder="e.g. info@uttarkashimandir.org"
                value={email}
                type="email"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <Input
              label="Physical Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
            <Input
              label="Google Maps Embed (src URL only)"
              value={mapCoordinatesUrl}
              onChange={(e) => setMapCoordinatesUrl(e.target.value)}
              required
            />
          </div>
        </Card>

        {/* Banking and Donation */}
        <Card className="p-6 bg-white border border-stone-200">
          <h3 className="font-serif font-bold text-stone-850 text-lg border-b border-stone-100 pb-2.5 mb-5 flex items-center gap-2">
            <Landmark size={18} className="text-saffron" />
            <span>Banking, UPI & QR Code Settings</span>
          </h3>
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Account Holder Name"
                value={accountHolderName}
                onChange={(e) => setAccountHolderName(e.target.value)}
                required
              />
              <Input
                label="UPI ID"
                placeholder="e.g. name@upi"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Bank Name"
                placeholder="e.g. State Bank of India"
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                required
              />
              <Input
                label="Account Number"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                required
              />
              <Input
                label="IFSC Code"
                value={ifscCode}
                onChange={(e) => setIfscCode(e.target.value)}
                required
              />
            </div>

            <Textarea
              label="Active Donation / Yagya Description"
              value={currentYagyaDescription}
              onChange={(e) => setCurrentYagyaDescription(e.target.value)}
              required
              rows={3}
            />

            <div className="flex flex-col">
              <label className="text-sm font-semibold text-stone-700 mb-1 font-sans">Donation UPI QR Code (Image)</label>
              <div className="flex gap-4 items-center">
                <div className="w-16 h-16 bg-stone-50 border border-stone-300 rounded overflow-hidden flex items-center justify-center shrink-0 relative animate-pulse">
                  {qrImageUrl ? (
                    <img src={qrImageUrl} alt="QR Code Preview" className="w-full h-full object-contain" />
                  ) : (
                    <span className="text-xs text-stone-300">No QR</span>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleQRChange}
                  className="text-xs text-stone-505 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-saffron/10 file:text-saffron hover:file:bg-saffron/20 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Action Button */}
        <div className="flex justify-end pt-2">
          <Button type="submit" variant="primary" className="py-3 px-8 text-sm font-bold flex items-center gap-2 border-none">
            <ShieldCheck size={18} />
            <span>Save All Configurations</span>
          </Button>
        </div>
      </form>
    </div>
  );
};

export default SettingsManager;
