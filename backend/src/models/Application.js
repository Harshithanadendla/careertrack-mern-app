import mongoose from 'mongoose';

export const APPLICATION_STATUSES = [
  'Applied',
  'Under Review',
  'Shortlisted',
  'Interview',
  'Selected',
  'Rejected',
];

export const JOB_TYPES = ['Full-time', 'Part-time', 'Internship', 'Contract', 'Freelance'];

export const INTERVIEW_ROUNDS = [
  'Phone Screen',
  'Online Assessment',
  'Technical',
  'System Design',
  'Managerial',
  'HR',
  'Final',
];

const applicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    companyName: { type: String, required: true, trim: true, maxlength: 100 },
    jobRole: { type: String, required: true, trim: true, maxlength: 100 },
    jobType: { type: String, enum: JOB_TYPES, default: 'Full-time' },
    location: { type: String, trim: true, maxlength: 100, default: '' },
    applicationDate: { type: Date, required: true, default: Date.now },
    status: { type: String, enum: APPLICATION_STATUSES, default: 'Applied' },
    interviewDate: { type: Date, default: null },
    interviewRound: { type: String, enum: [...INTERVIEW_ROUNDS, null], default: null },
    notes: { type: String, trim: true, maxlength: 2000, default: '' },
  },
  { timestamps: true }
);

applicationSchema.index({ userId: 1, applicationDate: -1 });
applicationSchema.index({ userId: 1, status: 1 });
applicationSchema.index({ userId: 1, interviewDate: 1 });

applicationSchema.set('toJSON', {
  versionKey: false,
  transform: (_doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    return ret;
  },
});

export const Application = mongoose.model('Application', applicationSchema);
