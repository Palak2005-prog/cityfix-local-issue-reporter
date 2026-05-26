import React, { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import type { Map as LeafletMap } from 'leaflet';
import { collection, query, onSnapshot, orderBy, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { Star } from 'lucide-react';
import PageHeader from '../components/PageHeader';

// Fix leaflet icon issue
// @ts-ignore
import icon from 'leaflet/dist/images/marker-icon.png';
// @ts-ignore
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

function MapUpdater({ issues }: { issues: any[] }) {
  const map = useMap();
  useEffect(() => {
    const validIssues = issues.filter(i => i.lat && i.lng);
    if (validIssues.length > 0) {
      const bounds = L.latLngBounds(validIssues.map(i => [i.lat, i.lng]));
      if (bounds.isValid()) {
         map.fitBounds(bounds, { padding: [50, 50], maxZoom: 14 });
      }
    }
  }, [issues, map]);
  return null;
}

function IssueFeedbackForm({ issueId }: { issueId: string }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [feedbackText, setFeedbackText] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;
    setLoading(true);
    try {
      await updateDoc(doc(db, 'issues', issueId), {
        feedbackRating: rating,
        feedbackText: feedbackText,
        updatedAt: serverTimestamp()
      });
      setSubmitted(true);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `issues/${issueId}`);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded text-center">
        <p className="text-xs text-green-400 font-bold uppercase tracking-wider">Feedback Submitted ✓</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 p-4 bg-zinc-950/50 border border-zinc-800 rounded-lg space-y-3 relative z-10">
      <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-widest text-center">Rate Resolution</h4>
      <div className="flex justify-center gap-1">
        {[1, 2, 3, 4, 5].map(star => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            className="focus:outline-none transition-transform hover:scale-110"
          >
            <Star 
              size={20} 
              className={`${(hoverRating || rating) >= star ? 'fill-yellow-500 text-yellow-500' : 'text-zinc-600'} transition-colors`} 
            />
          </button>
        ))}
      </div>
      <textarea
        value={feedbackText}
        onChange={e => setFeedbackText(e.target.value)}
        placeholder="Add a comment... (optional)"
        className="metallic-input w-full px-3 py-2 rounded text-xs resize-none"
        rows={2}
      />
      <button 
        type="submit" 
        disabled={loading || rating === 0}
        className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 disabled:opacity-50 text-white font-bold uppercase tracking-wider text-[10px] py-2.5 rounded-full transition-all shadow-[0_0_15px_rgba(192,38,211,0.3)] hover:shadow-[0_0_20px_rgba(192,38,211,0.5)]"
      >
        {loading ? 'Submitting...' : 'Submit Feedback'}
      </button>
    </form>
  );
}

const MOCK_ISSUES = [
  { id: 'REQ-8022', type: 'garbage', title: 'Illegal Dumping: Sakchi Market', status: 'Reported', statusColor: 'zinc', date: '30 MINS AGO', progress: 5, lat: 22.8000, lng: 86.2050 },
  { id: 'REQ-8021', type: 'water leakage', title: 'Main Pipe Burst: Bistupur Main Road', status: 'In Progress', statusColor: 'blue', date: '2 MINS AGO', progress: 65, lat: 22.8046, lng: 86.1950 },
  { id: 'REQ-8020', type: 'road damage', title: 'Deep Pothole: Kadma Link Road', status: 'Reported', statusColor: 'zinc', date: '5 HRS AGO', progress: 20, lat: 22.7950, lng: 86.1850 },
  { id: 'REQ-8019', type: 'water leakage', title: 'Continuous Leak: Sonari Aerodrome Area', status: 'Resolved', statusColor: 'green', date: '1 DAY AGO', progress: 100, lat: 22.8100, lng: 86.1900 },
  { id: 'REQ-8018', type: 'pothole', title: 'Sinkhole Forming: Telco Colony', status: 'Critical', statusColor: 'red', date: '2 DAYS AGO', progress: 10, lat: 22.7750, lng: 86.2200 },
  { id: 'REQ-8017', type: 'street light out', title: 'Broken Light: Mango Bridge', status: 'Reported', statusColor: 'zinc', date: '3 DAYS AGO', progress: 15, lat: 22.8250, lng: 86.2100 },
];

export default function Issues() {
  const { user } = useAuth();
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [issues, setIssues] = useState<any[]>(MOCK_ISSUES);

  useEffect(() => {
    const q = query(collection(db, 'issues'));
    const unsub = onSnapshot(q, (snapshot) => {
       const fetchedIssues = snapshot.docs.map(doc => {
         const data = doc.data();
         let statusColor = 'zinc';
         if (data.status === 'In Progress') statusColor = 'blue';
         if (data.status === 'Resolved') statusColor = 'green';
         if (data.status === 'Critical') statusColor = 'red';

         let dateStr = 'JUST NOW';
         if (data.createdAt) {
           const diff = Date.now() - data.createdAt.toMillis();
           const mins = Math.floor(diff / 60000);
           const hrs = Math.floor(mins / 60);
           const days = Math.floor(hrs / 24);
           if (days > 0) dateStr = `${days} DAYS AGO`;
           else if (hrs > 0) dateStr = `${hrs} HRS AGO`;
           else if (mins > 0) dateStr = `${mins} MINS AGO`;
         }

         return {
           id: doc.id,
           ...data,
           statusColor,
           date: dateStr
         };
       });
       fetchedIssues.sort((a: any, b: any) => (b.createdAt?.toMillis() || 0) - (a.createdAt?.toMillis() || 0));
       setIssues([...fetchedIssues, ...MOCK_ISSUES]);
    }, (err) => {
       handleFirestoreError(err, OperationType.LIST, 'issues');
    });
    return () => unsub();
  }, []);

  const filteredIssues = issues.filter(issue => {
    if (filterType !== 'all' && issue.type !== filterType) return false;
    if (filterStatus !== 'all') {
      const matchStatus = filterStatus === 'Open' ? ['Reported', 'Critical'].includes(issue.status) : issue.status === filterStatus;
      if (!matchStatus) return false;
    }
    return true;
  });

  return (
    <div className="space-y-8 flex flex-col h-full">
      <PageHeader
        videoSrc="https://assets.mixkit.co/videos/preview/mixkit-map-with-red-pin-pointers-in-a-network-4155-large.mp4"
        titleTop="Reported"
        titleBottom="Issues"
        description="Live database of civic anomalies and repair status."
      />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="metallic-input px-4 py-2.5 rounded-full text-sm min-w-32 bg-zinc-900 border-zinc-700 hover:border-fuchsia-500/50 transition-colors">
            <option value="all">All Categories</option>
            <option value="water leakage">Water Leakage</option>
            <option value="road damage">Road Damage</option>
            <option value="pothole">Pothole</option>
            <option value="street light out">Street Light Out</option>
            <option value="garbage">Garbage</option>
            <option value="other">Other</option>
          </select>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="metallic-input px-4 py-2.5 rounded-full text-sm min-w-32 bg-zinc-900 border-zinc-700 hover:border-fuchsia-500/50 transition-colors">
            <option value="all">All Statuses</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>
      </div>

      <div className="bg-gradient-to-br from-fuchsia-900/40 via-violet-900/20 to-zinc-900 p-1 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.5)] h-[400px]">
        <div className="bg-zinc-900 rounded-xl overflow-hidden h-full z-0 relative isolate border border-fuchsia-900/30">
           <MapContainer center={[22.8046, 86.2029]} zoom={13} style={{ height: '100%', width: '100%' }}>
             <MapUpdater issues={filteredIssues} />
             <TileLayer
               attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
               url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
             />
             {filteredIssues.map((issue) => (
               issue.lat && issue.lng ? (
                 <Marker key={issue.id} position={[issue.lat, issue.lng]}>
                   <Popup>
                     <div className="font-sans">
                       <h3 className="font-bold text-sm text-zinc-900">{issue.title}</h3>
                       <p className="text-xs text-zinc-500 mb-1">{issue.id}</p>
                       <p className="text-xs font-semibold capitalize break-words">{issue.type} • {issue.status}</p>
                     </div>
                   </Popup>
                 </Marker>
               ) : null
             ))}
           </MapContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIssues.map((issue) => (
          <div 
            key={issue.id} 
            className={`group bg-zinc-900 border-l-4 p-5 rounded-r-2xl shadow-lg hover:shadow-[0_0_20px_rgba(0,0,0,0.5)] transition-all ${
              issue.statusColor === 'blue' ? 'border-cyan-500 hover:bg-zinc-900/80' : 
              issue.statusColor === 'green' ? 'border-emerald-500 hover:bg-zinc-900/80' : 
              issue.statusColor === 'red' ? 'border-fuchsia-500 hover:bg-zinc-900/80' : 'border-zinc-500 hover:bg-zinc-900/80'
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase
                 ${issue.statusColor === 'blue' ? 'bg-cyan-500/20 text-cyan-400' : 
                 issue.statusColor === 'green' ? 'bg-emerald-500/20 text-emerald-400' : 
                 issue.statusColor === 'red' ? 'bg-fuchsia-500/20 text-fuchsia-400' : 'bg-zinc-800 text-zinc-400'}
              `}>
                {issue.type}
              </span>
              <span className="text-[10px] text-zinc-500 font-mono">{issue.date}</span>
            </div>
            <h3 className="text-white font-bold mb-1 truncate">{issue.title}</h3>
            <p className="text-xs text-zinc-400 mb-4 font-mono">ID: {issue.id} • {issue.status}</p>
            
            <div className="flex items-center gap-3 mt-auto">
              <div className="flex-1 bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${
                    issue.statusColor === 'blue' ? 'bg-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.5)]' : 
                    issue.statusColor === 'green' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 
                    issue.statusColor === 'red' ? 'bg-fuchsia-500 shadow-[0_0_10px_rgba(192,38,211,0.5)]' : 'bg-zinc-500'
                  }`} 
                  style={{ width: `${issue.progress}%` }} 
                />
              </div>
              <span className="text-[10px] font-mono text-zinc-500 w-8 text-right">{issue.progress}%</span>
            </div>
            {issue.status === 'Resolved' && user && issue.userId === user.uid && !issue.feedbackRating && (
              <IssueFeedbackForm issueId={issue.id} />
            )}
            {issue.feedbackRating && (
              <div className="mt-4 p-3 bg-zinc-900 border border-zinc-800 rounded flex gap-2 items-center">
                <span className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Your Rating:</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(star => (
                    <Star key={star} size={14} className={star <= issue.feedbackRating ? 'fill-yellow-500 text-yellow-500' : 'text-zinc-700'} />
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
        {filteredIssues.length === 0 && (
          <div className="col-span-full py-12 text-center text-zinc-500 font-mono text-sm uppercase">
            No issues found matching criteria
          </div>
        )}
      </div>
    </div>
  );
}
