import React, { useEffect, useState } from 'react';
import { collection, query, where, getDocs, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../AuthContext';
import { Job, Application } from '../types';
import { JobCard } from '../components/JobCard';
import { formatDate } from '../lib/utils';
import { motion } from 'motion/react';
import { Briefcase, FileText, User, CheckCircle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  const { user, profile } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !profile) return;

    let unsubscribeJobs: () => void;
    let unsubscribeApps: () => void;

    if (profile.role === 'employer') {
      const q = query(
        collection(db, 'jobs'),
        where('employerId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      unsubscribeJobs = onSnapshot(q, (snapshot) => {
        setJobs(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Job)));
      });

      const aq = query(
        collection(db, 'applications'),
        where('employerId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      unsubscribeApps = onSnapshot(aq, (snapshot) => {
        setApplications(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Application)));
      });
    } else {
      const aq = query(
        collection(db, 'applications'),
        where('workerId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      unsubscribeApps = onSnapshot(aq, (snapshot) => {
        setApplications(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Application)));
      });
    }

    setLoading(false);
    return () => {
      unsubscribeJobs?.();
      unsubscribeApps?.();
    };
  }, [user, profile]);

  if (loading) return <div className="flex justify-center py-20">Loading Dashboard...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
          {profile?.role === 'employer' ? 'Employer Dashboard' : 'Worker Dashboard'}
        </h1>
        <p className="text-gray-500 text-lg">Manage your {profile?.role === 'employer' ? 'job postings and applicants' : 'job applications'}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Stats Section */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
              <User className="h-5 w-5 text-blue-600" />
              <span>Profile Summary</span>
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-50">
                <span className="text-gray-500">Username</span>
                <span className="font-medium text-gray-900">{profile?.username}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-50">
                <span className="text-gray-500">Role</span>
                <span className="font-medium text-blue-600 capitalize">{profile?.role}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-500">Location</span>
                <span className="font-medium text-gray-900">{profile?.location || 'Not set'}</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-600 p-6 rounded-2xl text-white shadow-lg shadow-blue-100">
            <h3 className="text-lg font-bold mb-4">Quick Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                <p className="text-blue-100 text-xs uppercase font-bold mb-1">
                  {profile?.role === 'employer' ? 'Active Jobs' : 'Applied'}
                </p>
                <p className="text-2xl font-bold">{profile?.role === 'employer' ? jobs.length : applications.length}</p>
              </div>
              <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                <p className="text-blue-100 text-xs uppercase font-bold mb-1">
                  {profile?.role === 'employer' ? 'Total Apps' : 'Accepted'}
                </p>
                <p className="text-2xl font-bold">
                  {profile?.role === 'employer' 
                    ? applications.length 
                    : applications.filter(a => a.status === 'accepted').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Section */}
        <div className="lg:col-span-2 space-y-8">
          {profile?.role === 'employer' ? (
            <>
              <section>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
                    <Briefcase className="h-6 w-6 text-blue-600" />
                    <span>Your Job Postings</span>
                  </h2>
                  <Link to="/post-job" className="text-blue-600 font-bold hover:underline">View All</Link>
                </div>
                {jobs.length === 0 ? (
                  <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl p-10 text-center">
                    <p className="text-gray-500 mb-4">You haven't posted any jobs yet.</p>
                    <Link to="/post-job" className="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold">Post Your First Job</Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {jobs.slice(0, 3).map(job => (
                      <JobCard key={job.id} job={job} />
                    ))}
                  </div>
                )}
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                  <FileText className="h-6 w-6 text-blue-600" />
                  <span>Recent Applications</span>
                </h2>
                {applications.length === 0 ? (
                  <div className="bg-white p-8 rounded-2xl border border-gray-100 text-center text-gray-500">
                    No applications received yet.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {applications.map(app => (
                      <div key={app.id} className="bg-white p-4 rounded-xl border border-gray-100 flex justify-between items-center">
                        <div>
                          <p className="font-bold text-gray-900">{app.workerName}</p>
                          <p className="text-sm text-gray-500">Applied for: <span className="font-medium">Software Dev</span></p>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                          app.status === 'pending' ? 'bg-yellow-50 text-yellow-700' :
                          app.status === 'accepted' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                        }`}>
                          {app.status}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </>
          ) : (
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                <CheckCircle className="h-6 w-6 text-blue-600" />
                <span>Your Applications</span>
              </h2>
              {applications.length === 0 ? (
                <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl p-10 text-center">
                  <p className="text-gray-500 mb-4">You haven't applied to any jobs yet.</p>
                  <Link to="/jobs" className="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold">Browse Jobs</Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {applications.map(app => (
                    <motion.div 
                      key={app.id} 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="h-12 w-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                          <Briefcase className="h-6 w-6" />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">Job ID: {app.jobId.slice(0, 8)}...</h4>
                          <div className="flex items-center space-x-2 text-sm text-gray-500">
                            <Clock className="h-4 w-4" />
                            <span>Applied on {formatDate(app.createdAt)}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className={`px-4 py-2 rounded-xl text-sm font-bold uppercase tracking-wider ${
                          app.status === 'pending' ? 'bg-yellow-50 text-yellow-700' :
                          app.status === 'accepted' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                        }`}>
                          {app.status}
                        </div>
                        <Link to={`/jobs/${app.jobId}`} className="text-blue-600 font-bold hover:underline">View Job</Link>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
