import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Briefcase, DollarSign, ChevronRight } from 'lucide-react';
import { Job } from '../types';
import { formatDate, formatCurrency } from '../lib/utils';
import { motion } from 'motion/react';

interface JobCardProps {
  job: Job;
}

export const JobCard: React.FC<JobCardProps> = ({ job }) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-3">
          <div className="h-12 w-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <Briefcase className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
              {job.title}
            </h3>
            <p className="text-sm text-gray-500 font-medium">{job.employerName}</p>
          </div>
        </div>
        <div className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
          {job.type}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6 text-sm text-gray-600">
        <div className="flex items-center space-x-2">
          <MapPin className="h-4 w-4 text-gray-400" />
          <span>{job.location}</span>
        </div>
        <div className="flex items-center space-x-2">
          <DollarSign className="h-4 w-4 text-gray-400" />
          <span>{formatCurrency(job.salary)}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Clock className="h-4 w-4 text-gray-400" />
          <span>{formatDate(job.createdAt)}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Briefcase className="h-4 w-4 text-gray-400" />
          <span>{job.category}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-50">
        <Link
          to={`/jobs/${job.id}`}
          className="flex items-center space-x-1 text-blue-600 font-bold hover:text-blue-700 transition-colors"
        >
          <span>View Details</span>
          <ChevronRight className="h-4 w-4" />
        </Link>
        <div className="text-xs text-gray-400 italic">
          {job.status === 'open' ? 'Actively Hiring' : 'Closed'}
        </div>
      </div>
    </motion.div>
  );
};
