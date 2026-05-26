import React, { useState } from 'react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const userRef = doc(db, 'users', userCredential.user.uid);
        try {
          const userDoc = await getDoc(userRef);
          if (!userDoc.exists()) {
            await setDoc(userRef, {
              email: userCredential.user.email,
              createdAt: serverTimestamp()
            });
          }
        } catch (dbErr) {
          handleFirestoreError(dbErr, OperationType.CREATE, 'users');
        }
      }
      navigate('/');
    } catch (err: any) {
      console.error('Auth Error Full:', err);
      let errorMessage = `Auth failed: ${err.code} - ${err.message}`;
      
      if (err.message && err.message.includes('Firestore Error')) {
        errorMessage = 'Database permission error. Please try again or contact support.';
      } else if (err.code === 'auth/email-already-in-use') {
         errorMessage = 'An account with this email already exists. Please switch to Login.';
      } else if (err.code === 'auth/invalid-credential') {
         errorMessage = 'Invalid email or password. If you are trying to register a new account, please click "Sign up" below.';
      } else if (err.code === 'auth/weak-password') {
         errorMessage = 'Password should be at least 6 characters.';
      } else if (err.code === 'auth/invalid-email') {
         errorMessage = 'The email address is badly formatted.';
      } else if (err.code === 'auth/operation-not-allowed') {
         errorMessage = 'Email/Password sign-in is disabled. Please enable it in the Firebase Console (Authentication > Sign-in method).';
      } else if (err.message) {
         try {
           // check if it's our JSON string
           const parsed = JSON.parse(err.message);
           if (parsed.error) {
             errorMessage = parsed.error;
           }
         } catch {
           errorMessage = err.message;
         }
      }
      
      // Clean up "Firebase: Error (auth/...)" prefix if it exists
      if (errorMessage.startsWith('Firebase: ')) {
        errorMessage = errorMessage.replace(/^Firebase:\s*/, '').replace(/\s*\(auth\/.*\)\.?$/, '');
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-8 mt-4">
      <PageHeader
        videoSrc="https://assets.mixkit.co/videos/preview/mixkit-abstract-particle-network-background-12643-large.mp4"
        titleTop={isLogin ? 'Operator' : 'Citizen'}
        titleBottom={isLogin ? 'Login' : 'Registration'}
        description={isLogin ? 'Access the central infrastructure authority.' : 'Create an account to submit reports.'}
      />

      <div className="bg-gradient-to-br from-fuchsia-900/40 via-violet-900/20 to-zinc-900 p-1 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.5)]">
        <form onSubmit={handleSubmit} className="bg-zinc-900/80 backdrop-blur-md p-6 md:p-8 rounded-xl space-y-6 border border-fuchsia-900/30">
          {error && (
            <div className="bg-red-900/30 border border-red-500/50 text-red-400 p-3 rounded-sm text-sm">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-zinc-500 block">Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="operator@city.gov" 
              className="metallic-input w-full px-4 py-3 rounded-full text-sm border-zinc-700 hover:border-fuchsia-500/50 focus:border-fuchsia-500 transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-zinc-500 block">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="metallic-input w-full px-4 py-3 rounded-full text-sm border-zinc-700 hover:border-fuchsia-500/50 focus:border-fuchsia-500 transition-colors"
            />
          </div>

          <div className="pt-6 border-t border-zinc-800 flex flex-col gap-4">
            <button 
              type="submit" 
              disabled={loading}
              className="bg-gradient-to-r from-fuchsia-600 to-fuchsia-500 hover:from-fuchsia-500 hover:to-fuchsia-400 text-white w-full px-8 py-3 rounded-full font-bold tracking-widest text-xs uppercase flex items-center justify-center gap-2 disabled:opacity-50 transition-all shadow-[0_0_20px_rgba(192,38,211,0.4)] hover:shadow-[0_0_30px_rgba(192,38,211,0.6)]"
            >
              {loading ? 'PROCESSING...' : (isLogin ? 'AUTHENTICATE' : 'REGISTER')}
            </button>
            <button 
              type="button" 
              onClick={() => setIsLogin(!isLogin)}
              className="text-[10px] text-zinc-500 hover:text-white uppercase tracking-wider transition-colors"
            >
              {isLogin ? 'Need an account? Sign up' : 'Already registered? Login'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
