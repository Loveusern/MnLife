
import React, { useEffect, useState } from 'react';
import { User } from '../../types';
import { getAllUsers, updateUserDB, saveUser } from '../../services/supabaseService';
import { Search, Edit, Ban, UserPlus, X } from 'lucide-react';

const UserList: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  // New User Form State
  const [newUserPhone, setNewUserPhone] = useState('');
  const [newUserName, setNewUserName] = useState('');
  const [newUserPass, setNewUserPass] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    const data = await getAllUsers();
    setUsers(data);
    setLoading(false);
  };

  const filteredUsers = users.filter(u => 
    u.phone.includes(search) || 
    u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.uid.includes(search)
  );

  const handleBanToggle = async (user: User) => {
    alert(`Toggle ban for ${user.phone}`);
  };

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserPhone || !newUserPass || !newUserName) return;

    try {
      const newUser: User = {
        uid: Math.floor(10000000 + Math.random() * 90000000).toString(),
        name: newUserName,
        phone: newUserPhone,
        password: newUserPass,
        balance: 0,
        vipLevel: 'INTERN',
        vipActivationDate: new Date().toISOString(),
        joinDate: new Date().toISOString(),
        totalEarnings: 0,
        todayEarnings: 0,
        tasksCompletedToday: 0,
        teamCount: 0,
        level1Count: 0,
        level2Count: 0,
        level3Count: 0,
        vipTeamCount: 0,
        nonVipTeamCount: 0,
        teamDeposit: 0,
        teamWithdraw: 0,
        teamReferCommission: 0,
        teamTaskCommission: 0,
        todayReferCount: 0,
        referralCode: 'MN-' + Math.floor(1000 + Math.random() * 9000),
        referrer: 'MN-OFFICIAL', // Admin created users are direct to Official
        hasBot: false,
        avatar: 'Abby'
      };

      await saveUser(newUser);
      setShowAddModal(false);
      setNewUserPhone('');
      setNewUserName('');
      setNewUserPass('');
      fetchUsers(); // Refresh list
      alert('User added successfully!');
    } catch (error) {
      console.error(error);
      alert('Failed to add user. Phone might exist.');
    }
  };

  return (
    <div className="p-6 h-full flex flex-col animate-in fade-in duration-500 relative">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-black text-white uppercase tracking-tight">User Management</h2>
        <div className="flex space-x-2">
          <button onClick={() => setShowAddModal(true)} className="bg-emerald-600 px-4 py-2 rounded-xl text-xs font-bold uppercase flex items-center space-x-2">
            <UserPlus className="w-4 h-4" />
            <span>Add Member</span>
          </button>
          <button onClick={fetchUsers} className="bg-blue-600 px-4 py-2 rounded-xl text-xs font-bold uppercase">Refresh</button>
        </div>
      </div>

      <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search by Phone, UID or Name..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-11 pr-4 text-sm font-bold text-white focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div className="flex-1 overflow-hidden bg-slate-900 border border-slate-800 rounded-2xl">
        <div className="overflow-y-auto h-full">
          <table className="w-full text-left">
            <thead className="bg-slate-950 sticky top-0 z-10">
              <tr>
                <th className="p-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">User Info</th>
                <th className="p-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Balance</th>
                <th className="p-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">VIP Level</th>
                <th className="p-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {loading ? (
                <tr><td colSpan={4} className="p-8 text-center text-slate-500">Loading...</td></tr>
              ) : filteredUsers.map((user) => (
                <tr key={user.phone} className="hover:bg-white/5 transition-colors">
                  <td className="p-4">
                    <div>
                      <p className="text-sm font-bold text-white">{user.name || 'No Name'}</p>
                      <p className="text-xs text-slate-500">{user.phone}</p>
                      <p className="text-[10px] text-blue-500">UID: {user.uid}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-sm font-bold text-emerald-400">৳{user.balance}</p>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                      user.vipLevel === 'INTERN' ? 'bg-slate-800 text-slate-400' : 'bg-blue-600/20 text-blue-400'
                    }`}>
                      {user.vipLevel}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button className="p-2 bg-blue-600/10 text-blue-500 rounded-lg hover:bg-blue-600 hover:text-white transition-all">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleBanToggle(user)} className="p-2 bg-rose-600/10 text-rose-500 rounded-lg hover:bg-rose-600 hover:text-white transition-all">
                        <Ban className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl w-full max-w-sm shadow-2xl animate-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-black text-white uppercase">Add New Member</h3>
              <button onClick={() => setShowAddModal(false)} className="p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <form onSubmit={handleAddUser} className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 block">Full Name</label>
                <input 
                  type="text" 
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm font-bold text-white focus:outline-none focus:border-blue-500"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 block">Phone Number</label>
                <input 
                  type="tel" 
                  value={newUserPhone}
                  onChange={(e) => setNewUserPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm font-bold text-white focus:outline-none focus:border-blue-500"
                  placeholder="01xxxxxxxxx"
                  required
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 block">Password</label>
                <input 
                  type="text" 
                  value={newUserPass}
                  onChange={(e) => setNewUserPass(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm font-bold text-white focus:outline-none focus:border-blue-500"
                  placeholder="Password"
                  required
                />
              </div>
              
              <button type="submit" className="w-full bg-blue-600 py-3 rounded-xl text-xs font-black uppercase tracking-widest text-white mt-4">
                Create User
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserList;
