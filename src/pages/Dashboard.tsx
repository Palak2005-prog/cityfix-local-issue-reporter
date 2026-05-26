import React, { useState, useEffect, useMemo } from 'react';
import { collection, query, onSnapshot, doc, updateDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { Trash2, AlertCircle, CheckCircle2, MoreVertical, BarChart3 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function Dashboard() {
  const { user, isAdmin } = useAuth();
  const [issues, setIssues] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [tab, setTab] = useState<'analytics'|'issues'|'users'>('analytics');

  const chartData = useMemo(() => {
    const statuses = {
      'Reported': 0,
      'In Progress': 0,
      'Resolved': 0,
      'Critical': 0
    };
    issues.forEach(issue => {
      if (statuses[issue.status as keyof typeof statuses] !== undefined) {
        statuses[issue.status as keyof typeof statuses]++;
      }
    });
    return [
      { name: 'Reported', count: statuses['Reported'], color: '#3b82f6' },
      { name: 'In Progress', count: statuses['In Progress'], color: '#eab308' },
      { name: 'Resolved', count: statuses['Resolved'], color: '#10b981' },
      { name: 'Critical', count: statuses['Critical'], color: '#ef4444' },
    ];
  }, [issues]);

  useEffect(() => {
    if (!isAdmin) return;

    if (tab === 'issues') {
       const q = query(collection(db, 'issues'));
       const unsub = onSnapshot(q, (snapshot) => {
         const issuesData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
         // Sort by createdAt desc inside map
         issuesData.sort((a: any, b: any) => b.createdAt?.toMillis() - a.createdAt?.toMillis());
         setIssues(issuesData);
       }, (err) => {
         handleFirestoreError(err, OperationType.LIST, 'issues');
       });
       return () => unsub();
    } else {
       const q = query(collection(db, 'users'));
       const unsub = onSnapshot(q, (snapshot) => {
         const usersData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
         setUsers(usersData);
       }, (err) => {
         handleFirestoreError(err, OperationType.LIST, 'users');
       });
       return () => unsub();
    }
  }, [isAdmin, tab]);

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  const handleUpdateStatus = async (issueId: string, newStatus: string) => {
     try {
       await updateDoc(doc(db, 'issues', issueId), {
         status: newStatus,
         updatedAt: serverTimestamp()
       });
     } catch (err: any) {
        handleFirestoreError(err, OperationType.UPDATE, `issues/${issueId}`);
     }
  };

  const handleDeleteIssue = async (issueId: string) => {
    if (!confirm('Are you sure you want to delete this issue?')) return;
    try {
      await deleteDoc(doc(db, 'issues', issueId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `issues/${issueId}`);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('Are you sure you want to delete this user? This will not delete their Auth record.')) return;
    try {
       await deleteDoc(doc(db, 'users', userId));
    } catch (err) {
       handleFirestoreError(err, OperationType.DELETE, `users/${userId}`);
    }
  };

  return (
    <div className="space-y-8">
       <PageHeader
        videoSrc="https://assets.mixkit.co/videos/preview/mixkit-abstract-network-of-interconnected-polygon-nodes-427-large.mp4"
        titleTop="Admin"
        titleBottom="Dashboard"
        description="Manage issues, users, and overall system state."
      />

       <div className="flex flex-wrap gap-4 border-b border-zinc-800 pb-4">
         <button 
           onClick={() => setTab('analytics')}
           className={`metallic-btn px-6 py-2 rounded-full text-sm font-bold uppercase transition-all ${tab === 'analytics' ? 'bg-gradient-to-r from-fuchsia-600 to-violet-600 text-white shadow-[0_0_15px_rgba(192,38,211,0.4)]' : 'bg-zinc-900 border border-zinc-700 text-zinc-500 hover:text-white hover:border-fuchsia-500/50'}`}
         >
           Analytics
         </button>
         <button 
           onClick={() => setTab('issues')}
           className={`metallic-btn px-6 py-2 rounded-full text-sm font-bold uppercase transition-all ${tab === 'issues' ? 'bg-gradient-to-r from-fuchsia-600 to-violet-600 text-white shadow-[0_0_15px_rgba(192,38,211,0.4)]' : 'bg-zinc-900 border border-zinc-700 text-zinc-500 hover:text-white hover:border-fuchsia-500/50'}`}
         >
           Manage Issues
         </button>
         <button 
           onClick={() => setTab('users')}
           className={`metallic-btn px-6 py-2 rounded-full text-sm font-bold uppercase transition-all ${tab === 'users' ? 'bg-gradient-to-r from-fuchsia-600 to-violet-600 text-white shadow-[0_0_15px_rgba(192,38,211,0.4)]' : 'bg-zinc-900 border border-zinc-700 text-zinc-500 hover:text-white hover:border-fuchsia-500/50'}`}
         >
           Manage Users
         </button>
       </div>

       {tab === 'analytics' && (
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
           <div className="lg:col-span-2 bg-zinc-900/80 backdrop-blur-md border border-fuchsia-900/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
             <h3 className="text-xl font-bold font-display text-white mb-6 uppercase tracking-wider">Reports by Status</h3>
             <div className="h-[300px] w-full relative z-10">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                   <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                   <XAxis dataKey="name" stroke="#a1a1aa" tick={{ fill: '#a1a1aa', fontSize: 12 }} />
                   <YAxis allowDecimals={false} stroke="#a1a1aa" tick={{ fill: '#a1a1aa', fontSize: 12 }} />
                   <Tooltip 
                     cursor={{ fill: '#27272a', opacity: 0.5 }}
                     contentStyle={{ backgroundColor: '#18181b', borderColor: '#3f3f46', borderRadius: '8px', color: '#fff' }}
                   />
                   <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                     {chartData.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={entry.color} />
                     ))}
                   </Bar>
                 </BarChart>
               </ResponsiveContainer>
             </div>
           </div>
           
           <div className="space-y-6">
             <div className="bg-gradient-to-br from-fuchsia-900/40 to-violet-900/40 border border-fuchsia-500/30 rounded-2xl p-6 shadow-xl">
               <h3 className="text-zinc-400 font-bold uppercase tracking-wider text-sm mb-2">Total Reports</h3>
               <p className="text-5xl font-black text-white font-display mb-1">{issues.length}</p>
               <p className="text-emerald-400 text-sm font-medium">All Time Volume</p>
             </div>
             
             <div className="bg-zinc-900/80 backdrop-blur-md border border-zinc-800 rounded-2xl p-6 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
               <h3 className="text-zinc-400 font-bold uppercase tracking-wider text-sm mb-2">Active Users</h3>
               <p className="text-5xl font-black text-white font-display mb-1">{users.length}</p>
               <p className="text-cyan-400 text-sm font-medium">Community Members</p>
             </div>
           </div>
         </div>
       )}

       {tab === 'issues' && (
         <div className="bg-zinc-900/80 backdrop-blur-md border border-fuchsia-900/30 rounded-2xl overflow-hidden shadow-xl">
           <table className="w-full text-left text-sm text-zinc-400">
             <thead className="text-xs uppercase bg-zinc-800/50 text-zinc-500 border-b border-zinc-800">
               <tr>
                 <th className="px-6 py-4">Title / Type</th>
                 <th className="px-6 py-4">Location</th>
                 <th className="px-6 py-4">Status</th>
                 <th className="px-6 py-4 text-right">Actions</th>
               </tr>
             </thead>
             <tbody>
               {issues.map(issue => (
                 <tr key={issue.id} className="border-b border-zinc-800 hover:bg-zinc-800/30">
                   <td className="px-6 py-4">
                     <p className="text-white font-bold">{issue.title}</p>
                     <p className="text-[10px] uppercase font-mono mt-1">{issue.type}</p>
                   </td>
                   <td className="px-6 py-4">
                     <p>{issue.location}</p>
                     {issue.lat && <p className="text-[10px] font-mono mt-1">{issue.lat.toFixed(4)}, {issue.lng.toFixed(4)}</p>}
                   </td>
                   <td className="px-6 py-4">
                      <select 
                        value={issue.status}
                        onChange={(e) => handleUpdateStatus(issue.id, e.target.value)}
                        className="bg-zinc-900 border border-zinc-700 text-white rounded px-2 py-1 text-xs"
                      >
                        <option value="Reported">Reported</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                        <option value="Critical">Critical</option>
                      </select>
                   </td>
                   <td className="px-6 py-4 text-right">
                     <button 
                       onClick={() => handleDeleteIssue(issue.id)}
                       className="text-red-500 hover:text-red-400 transition-colors bg-red-500/10 p-2 rounded"
                       title="Delete Issue"
                     >
                       <Trash2 size={16} />
                     </button>
                   </td>
                 </tr>
               ))}
               {issues.length === 0 && (
                 <tr>
                   <td colSpan={4} className="px-6 py-16 text-center">
                      <div className="flex flex-col items-center justify-center text-zinc-500 space-y-4">
                        <AlertCircle size={48} className="text-zinc-700" />
                        <p className="uppercase font-mono text-sm tracking-widest text-zinc-500">No issues found</p>
                      </div>
                    </td>
                 </tr>
               )}
             </tbody>
           </table>
         </div>
       )}

       {tab === 'users' && (
         <div className="bg-zinc-900/80 backdrop-blur-md border border-fuchsia-900/30 rounded-2xl overflow-hidden shadow-xl">
           <table className="w-full text-left text-sm text-zinc-400">
             <thead className="text-xs uppercase bg-zinc-800/50 text-zinc-500 border-b border-zinc-800">
               <tr>
                 <th className="px-6 py-4">Email</th>
                 <th className="px-6 py-4">Joined</th>
                 <th className="px-6 py-4 text-right">Actions</th>
               </tr>
             </thead>
             <tbody>
               {users.map(u => (
                 <tr key={u.id} className="border-b border-zinc-800 hover:bg-zinc-800/30">
                   <td className="px-6 py-4 text-white font-medium">{u.email}</td>
                   <td className="px-6 py-4 font-mono text-xs">{u.createdAt?.toDate().toLocaleDateString() || 'N/A'}</td>
                   <td className="px-6 py-4 text-right">
                     <button 
                       onClick={() => handleDeleteUser(u.id)}
                       className="text-red-500 hover:text-red-400 transition-colors bg-red-500/10 p-2 rounded"
                       title="Delete User Data"
                     >
                       <Trash2 size={16} />
                     </button>
                   </td>
                 </tr>
               ))}
               {users.length === 0 && (
                 <tr>
                   <td colSpan={3} className="px-6 py-16 text-center">
                     <div className="flex flex-col items-center justify-center text-zinc-500 space-y-4">
                       <AlertCircle size={48} className="text-zinc-700" />
                       <p className="uppercase font-mono text-sm tracking-widest text-zinc-500">No users found</p>
                     </div>
                   </td>
                 </tr>
               )}
             </tbody>
           </table>
         </div>
       )}
    </div>
  );
}
