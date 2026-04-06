import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { doc, getDoc, addDoc, collection, serverTimestamp, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../AuthContext';
import { Job, Application } from '../types';
import { formatDate, formatCurrency } from '../lib/utils';
import { motion } from 'motion/react';
import { MapPin, Briefcase, DollarSign, Calendar, ArrowLeft, Send, CheckCircle, AlertCircle, Building } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export const JobDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      if (!id) return;
      try {
        const docRef = doc(db, 'jobs', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setJob({ id: docSnap.id, ...docSnap.data() } as Job);
          
          // Check if already applied
          if (user) {
            const q = query(
              collection(db, 'applications'),
              where('jobId', '==', id),
              where('workerId', '==', user.uid)
            );
            const querySnapshot = await getDocs(q);
            setHasApplied(!querySnapshot.empty);
          }
        } else {
          navigate('/jobs');
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id, user, navigate]);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !job || profile?.role !== 'worker') return;

    setApplying(true);
    setError('');

    try {
      await addDoc(collection(db, 'applications'), {
        jobId: job.id,
        workerId: user.uid,
        workerName: profile.username || 'Anonymous Worker',
        employerId: job.employerId,
        status: 'pending',
        message: message,
        createdAt: serverTimestamp(),
      });
      setSuccess(true);
      setHasApplied(true);
    } catch (err: any) {
      console.error(err);
      setError('Failed to submit application. Please try again.');
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <div className="flex justify-center py-20">Loading job details...</div>;
  if (!job) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/jobs" className="inline-flex items-center space-x-2 text-gray-500 hover:text-blue-600 font-bold mb-8 transition-colors">
        <ArrowLeft className="h-5 w-5" />
        <span>Back to Job Listings</span>
      </Link>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Header Section */}
        <div className="bg-blue-600 p-8 md:p-12 text-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="bg-white/20 inline-block px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider mb-4 backdrop-blur-sm">
                {job.category}
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{job.title}</h1>
              <div className="flex flex-wrap gap-6 text-blue-50">
                <div className="flex items-center space-x-2">
                  <Building className="h-5 w-5" />
                  <span className="font-bold">{job.employerName}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5" />
                  <span>Posted on {formatDate(job.createdAt)}</span>
                </div>
              </div>
            </div>
            <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-md border border-white/20">
              <p className="text-blue-100 text-xs uppercase font-bold mb-1">Monthly Salary</p>
              <p className="text-3xl font-extrabold">{formatCurrency(job.salary)}</p>
              <p className="text-blue-200 text-sm mt-1">{job.type}</p>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-8 md:p-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Job Description</h2>
            <div className="prose prose-blue max-w-none text-gray-600 leading-relaxed">
              <ReactMarkdown>{job.description}</ReactMarkdown>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24">
              {success ? (
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-green-50 border border-green-100 p-8 rounded-3xl text-center"
                >
                  <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-green-900 mb-2">Application Sent!</h3>
                  <p className="text-green-700 text-sm mb-6">Your application has been successfully submitted to {job.employerName}.</p>
                  <Link to="/dashboard" className="block w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition-all">
                    Go to Dashboard
                  </Link>
                </motion.div>
              ) : hasApplied ? (
                <div className="bg-blue-50 border border-blue-100 p-8 rounded-3xl text-center">
                  <CheckCircle className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-blue-900 mb-2">Already Applied</h3>
                  <p className="text-blue-700 text-sm mb-6">You have already submitted an application for this position.</p>
                  <Link to="/dashboard" className="block w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all">
                    Track Application
                  </Link>
                </div>
              ) : profile?.role === 'employer' ? (
                <div className="bg-gray-50 border border-gray-100 p-8 rounded-3xl text-center">
                  <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Employer View</h3>
                  <p className="text-gray-500 text-sm">Employers cannot apply for jobs. Use your dashboard to manage your own postings.</p>
                </div>
              ) : !user ? (
                <div className="bg-gray-900 p-8 rounded-3xl text-white text-center shadow-2xl">
                  <h3 className="text-xl font-bold mb-4">Ready to Apply?</h3>
                  <p className="text-gray-400 text-sm mb-8">Sign in to your worker account to apply for this position.</p>
                  <Link to="/login" className="block w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all mb-4">
                    Login to Apply
                  </Link>
                  <p className="text-xs text-gray-500">Don't have an account? <Link to="/signup" className="text-blue-400 font-bold">Sign Up</Link></p>
                </div>
              ) : (
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                    <Send className="h-5 w-5 text-blue-600" />
                    <span>Apply for this Job</span>
                  </h3>
                  <form onSubmit={handleApply} className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Cover Message (Optional)</label>
                      <textarea
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Why are you a good fit for this role?"
                        className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none text-sm"
                      />
                    </div>
                    {error && <p className="text-red-500 text-xs font-bold">{error}</p>}
                    <button
                      type="submit"
                      disabled={applying}
                      className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 disabled:opacity-50"
                    >
                      {applying ? 'Submitting...' : 'Submit Application'}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
