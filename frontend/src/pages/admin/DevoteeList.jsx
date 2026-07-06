import React, { useEffect, useState } from 'react';
import { devoteeAPI } from '../../services/api';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import Pagination from '../../components/common/Pagination';
import Button from '../../components/common/Button';
import { UsersRound, Search, FileDown, Eye, X, User } from 'lucide-react';

const DevoteeList = () => {
  const [devotees, setDevotees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDevotee, setSelectedDevotee] = useState(null);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const fetchDevotees = async () => {
    setLoading(true);
    try {
      const { data } = await devoteeAPI.getAll();
      setDevotees(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDevotees();
  }, []);

  // Filter devotees by search
  const filteredDevotees = devotees.filter((d) => {
    const query = searchQuery.toLowerCase();
    return (
      d.fullName.toLowerCase().includes(query) ||
      d.fathersName.toLowerCase().includes(query) ||
      d.phone.includes(query) ||
      d.address.toLowerCase().includes(query)
    );
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredDevotees.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredDevotees.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Reset pagination on search query change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  // Export to CSV
  const handleExportCSV = () => {
    if (devotees.length === 0) return;
    
    const headers = ['ID', 'Full Name', "Father's Name", 'Phone', 'Email', 'Address', 'Registered Date'];
    const rows = devotees.map(d => [
      d._id,
      `"${d.fullName}"`,
      `"${d.fathersName}"`,
      d.phone,
      d.email || '',
      `"${d.address}"`,
      new Date(d.createdAt).toLocaleDateString()
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Devotee_Records_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading && devotees.length === 0) return <Loader size="medium" />;

  return (
    <div className="flex flex-col gap-6 text-left font-sans">
      {/* Top search & export bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:max-w-md">
          <Input
            placeholder="Search by Name, Father's Name, Phone, Address..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
          <Search size={18} className="absolute left-3.5 top-10 text-stone-400 pointer-events-none" />
        </div>

        <Button
          onClick={handleExportCSV}
          disabled={devotees.length === 0}
          variant="secondary"
          className="w-full md:w-auto py-2.5 px-5 flex items-center justify-center gap-2 text-sm font-bold"
        >
          <FileDown size={16} />
          <span>Export CSV Records</span>
        </Button>
      </div>

      {/* Devotees List Panel */}
      <Card className="p-6 bg-white border border-stone-200">
        <h3 className="font-serif font-bold text-stone-850 text-lg border-b border-stone-100 pb-2 mb-4 font-sans">
          Devotee Registry List ({filteredDevotees.length} records)
        </h3>
        
        {filteredDevotees.length === 0 ? (
          <EmptyState message="No devotee records match your query." icon={UsersRound} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm font-semibold">
              <thead>
                <tr className="border-b border-stone-200 text-stone-400 text-left font-sans">
                  <th className="pb-3 pr-4">Reg. Date</th>
                  <th className="pb-3 pr-4">Full Name</th>
                  <th className="pb-3 pr-4">Father's Name</th>
                  <th className="pb-3 pr-4">Phone</th>
                  <th className="pb-3 pr-4">Address</th>
                  <th className="pb-3 text-right">Card</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-medium font-sans">
                {currentItems.map((d) => (
                  <tr key={d._id} className="hover:bg-stone-50/50">
                    <td className="py-3.5 pr-4 text-stone-500 font-mono text-xs">
                      {new Date(d.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 pr-4 font-bold text-stone-800">{d.fullName}</td>
                    <td className="py-3.5 pr-4 text-stone-600 font-serif text-base">{d.fathersName}</td>
                    <td className="py-3.5 pr-4 text-stone-700 font-mono">{d.phone}</td>
                    <td className="py-3.5 pr-4 text-stone-500 max-w-[150px] truncate">{d.address}</td>
                    <td className="py-3.5 text-right">
                      <button
                        onClick={() => setSelectedDevotee(d)}
                        className="p-1.5 text-stone-400 hover:text-saffron border border-stone-200 rounded hover:bg-white cursor-pointer bg-transparent"
                        title="View Membership Card"
                      >
                        <Eye size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </Card>

      {/* Devotee Card Dialog Popup */}
      {selectedDevotee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl border border-stone-200 max-w-sm w-full p-6 flex flex-col items-center">
            <div className="w-full flex justify-end mb-2">
              <button
                onClick={() => setSelectedDevotee(null)}
                className="text-stone-400 hover:text-stone-700 p-1 border-none bg-transparent cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Virtual card replica */}
            <div className="w-full bg-gradient-to-b from-cream-light to-cream border-[6px] border-brass border-double rounded-xl p-5 flex flex-col items-center relative overflow-hidden text-left mb-4">
              <div className="absolute inset-0 flex items-center justify-center text-stone-200/20 text-6xl font-bold select-none pointer-events-none">
                🕉️
              </div>
              <div className="text-center w-full border-b-2 border-brass/20 pb-2 mb-3 relative z-10">
                <span className="text-xl">🪔</span>
                <h4 className="font-serif font-bold text-stone-850 text-sm leading-none tracking-wide">
                  श्री राधा कृष्ण मंदिर
                </h4>
                <span className="text-[8px] text-saffron uppercase font-bold tracking-widest block mt-0.5 font-sans">
                  Devotee Membership Card
                </span>
              </div>
              <div className="w-full grid grid-cols-12 gap-3 items-start relative z-10 text-stone-700">
                <div className="col-span-4 flex flex-col items-center">
                  <div className="w-16 h-20 bg-stone-105 border border-stone-300 rounded overflow-hidden flex items-center justify-center text-stone-300">
                    {selectedDevotee.avatar ? (
                      <img src={selectedDevotee.avatar} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      <User size={28} />
                    )}
                  </div>
                  <span className="text-[7px] text-stone-400 font-bold tracking-wider mt-1 text-center font-mono uppercase">
                    ID: {selectedDevotee._id.slice(-6)}
                  </span>
                </div>
                <div className="col-span-8 flex flex-col gap-1 text-[10px]">
                  <div>
                    <span className="text-[8px] text-stone-400 font-bold block uppercase tracking-wider">नाम (Name)</span>
                    <span className="font-bold text-stone-850 font-serif text-xs">{selectedDevotee.fullName}</span>
                  </div>
                  <div>
                    <span className="text-[8px] text-stone-400 font-bold block uppercase tracking-wider font-sans">पिता (Father's Name)</span>
                    <span className="font-semibold text-stone-800 font-serif">{selectedDevotee.fathersName}</span>
                  </div>
                  <div>
                    <span className="text-[8px] text-stone-400 font-bold block uppercase tracking-wider font-sans">संपर्क (Phone)</span>
                    <span className="font-mono font-bold text-stone-850">{selectedDevotee.phone}</span>
                  </div>
                  <div>
                    <span className="text-[8px] text-stone-400 font-bold block uppercase tracking-wider font-sans">पता (Address)</span>
                    <span className="font-medium text-stone-700 leading-tight block truncate max-w-[150px]">{selectedDevotee.address}</span>
                  </div>
                </div>
              </div>
              <div className="w-full border-t border-brass/20 mt-4 pt-2 text-center text-[8px] text-stone-400 font-medium relative z-10">
                <span>उत्तरकाशी, उत्तराखंड | जारी तिथि: {new Date(selectedDevotee.createdAt).toLocaleDateString('hi-IN')}</span>
              </div>
            </div>

            <Button variant="secondary" onClick={() => setSelectedDevotee(null)} className="w-full py-2 text-xs">
              Close Preview
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DevoteeList;
