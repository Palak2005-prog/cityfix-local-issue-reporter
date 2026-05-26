import React, { useState } from 'react';
import { Image as ImageIcon, MapPin } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

export default function ReportIssue() {
  const [submitted, setSubmitted] = useState(false);
  const [type, setType] = useState('water leakage');
  const [severity, setSeverity] = useState('low');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert("Please login to submit a report.");
      navigate('/auth');
      return;
    }
    
    setLoading(true);
    try {
      // Jamshedpur coords approx 22.8046, 86.2029
      const lat = 22.8046 + (Math.random() - 0.5) * 0.05;
      const lng = 86.2029 + (Math.random() - 0.5) * 0.05;

      await addDoc(collection(db, 'issues'), {
        userId: user.uid,
        title: title || `${type} Issue`,
        type,
        severity,
        location,
        description,
        status: 'Reported',
        progress: 0,
        lat,
        lng,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        navigate('/issues');
      }, 2000);
    } catch (err: any) {
      handleFirestoreError(err, OperationType.CREATE, 'issues');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <PageHeader
        videoSrc="https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-connection-background-loop-47206-large.mp4"
        titleTop="Submit"
        titleBottom="An Issue"
        description="File a new report directly to the central infrastructure authority."
      />

      <div className="bg-gradient-to-br from-fuchsia-900/40 via-violet-900/20 to-zinc-900 p-1 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.5)]">
        <form onSubmit={handleSubmit} className="bg-zinc-900/80 backdrop-blur-md p-6 md:p-8 rounded-xl space-y-6 border border-fuchsia-900/30">
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-zinc-500 block">Short Title</label>
            <input 
              type="text" 
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Deep pothole on Main St" 
              className="metallic-input w-full px-4 py-3 rounded-xl text-sm border-zinc-700 hover:border-fuchsia-500/50 focus:border-fuchsia-500 transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-zinc-500 block">Issue Category</label>
              <select value={type} onChange={e => setType(e.target.value)} className="metallic-input w-full px-4 py-3 rounded-xl text-sm appearance-none border-zinc-700 hover:border-fuchsia-500/50 focus:border-fuchsia-500 transition-colors">
                <option value="water leakage">Water Leakage</option>
                <option value="road damage">Road Damage</option>
                <option value="pothole">Pothole</option>
                <option value="street light out">Street Light Out</option>
                <option value="garbage">Garbage</option>
                <option value="other">Other Civic Hazard</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-zinc-500 block">Severity Level</label>
              <select value={severity} onChange={e => setSeverity(e.target.value)} className="metallic-input w-full px-4 py-3 rounded-xl text-sm appearance-none border-zinc-700 hover:border-fuchsia-500/50 focus:border-fuchsia-500 transition-colors">
                <option value="low">Low - Monitor</option>
                <option value="medium">Medium - Needs Repair</option>
                <option value="high">High - Safety Concern</option>
                <option value="critical">Critical - Immediate</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-zinc-500 flex items-center gap-2">
              Location <MapPin size={10}/>
            </label>
            <input 
              type="text" 
              required
              value={location}
              onChange={e => setLocation(e.target.value)}
              placeholder="E.g., Intersection of 5th and Main" 
              className="metallic-input w-full px-4 py-3 rounded-xl text-sm border-zinc-700 hover:border-fuchsia-500/50 focus:border-fuchsia-500 transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-zinc-500 block">Detailed Description</label>
            <textarea 
              rows={4}
              required
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Describe the issue, size of the hole, rate of water flow, etc." 
              className="metallic-input w-full px-4 py-3 rounded-xl text-sm resize-none border-zinc-700 hover:border-fuchsia-500/50 focus:border-fuchsia-500 transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-zinc-500 block">Photographic Evidence</label>
            <div className="border border-dashed border-zinc-700 bg-zinc-900/50 rounded-sm p-8 flex flex-col items-center justify-center text-zinc-400 hover:border-blue-500 hover:text-blue-400 transition-colors cursor-pointer opacity-50">
              <ImageIcon size={24} className="mb-2" />
              <span className="text-xs font-bold uppercase tracking-wider">Image Upload Disabled</span>
              <span className="text-[10px] text-zinc-500 mt-1">Temporarily disabled</span>
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[10px] text-zinc-500 uppercase tracking-wider">
              {user ? 'By submitting, you certify accuracy.' : 'Please login to submit a report.'}
            </p>
            <button 
              type="submit" 
              disabled={loading || submitted}
              className="bg-gradient-to-r from-fuchsia-600 to-fuchsia-500 hover:from-fuchsia-500 hover:to-fuchsia-400 text-white w-full sm:w-auto px-8 py-3 rounded-full font-bold tracking-widest text-xs uppercase flex items-center justify-center gap-2 disabled:opacity-50 transition-all shadow-[0_0_20px_rgba(192,38,211,0.4)] hover:shadow-[0_0_30px_rgba(192,38,211,0.6)]"
            >
              {loading ? 'PROCESSING...' : submitted ? 'TRANSMITTED ✓' : 'TRANSMIT REPORT'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
