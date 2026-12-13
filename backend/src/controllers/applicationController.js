import { matchedData } from 'express-validator';
import { Application } from '../models/Application.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const WRITABLE_FIELDS = [
  'companyName',
  'jobRole',
  'jobType',
  'location',
  'applicationDate',
  'status',
  'interviewDate',
  'interviewRound',
  'notes',
];

const SORTS = {
  newest: { applicationDate: -1, createdAt: -1 },
  oldest: { applicationDate: 1, createdAt: 1 },
  company: { companyName: 1 },
  interview: { interviewDate: 1 },
};

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function pickWritable(source) {
  const data = {};
  for (const field of WRITABLE_FIELDS) {
    if (source[field] === undefined) continue;
    let value = source[field];
    if ((field === 'interviewDate' || field === 'interviewRound') && (value === '' || value === null)) {
      value = null;
    }
    data[field] = value;
  }
  return data;
}

async function findOwned(id, userId) {
  const application = await Application.findOne({ _id: id, userId });
  if (!application) throw ApiError.notFound('Application not found');
  return application;
}

export const listApplications = asyncHandler(async (req, res) => {
  const { search, status, jobType, sort = 'newest', page = 1, limit = 50 } = req.query;

  const filter = { userId: req.user._id };
  if (search?.trim()) {
    filter.companyName = { $regex: escapeRegex(search.trim()), $options: 'i' };
  }
  if (status && status !== 'All') filter.status = status;
  if (jobType && jobType !== 'All') filter.jobType = jobType;
  if (sort === 'interview') filter.interviewDate = { $ne: null };

  const [items, total] = await Promise.all([
    Application.find(filter)
      .sort(SORTS[sort] || SORTS.newest)
      .skip((page - 1) * limit)
      .limit(limit),
    Application.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data: items,
    pagination: { page, limit, total, pages: Math.max(1, Math.ceil(total / limit)) },
  });
});

export const getApplication = asyncHandler(async (req, res) => {
  const application = await findOwned(req.params.id, req.user._id);
  res.json({ success: true, data: application });
});

export const createApplication = asyncHandler(async (req, res) => {
  const data = pickWritable(matchedData(req, { locations: ['body'] }));
  const application = await Application.create({ ...data, userId: req.user._id });
  res.status(201).json({ success: true, data: application });
});

export const updateApplication = asyncHandler(async (req, res) => {
  const application = await findOwned(req.params.id, req.user._id);
  const data = pickWritable(matchedData(req, { locations: ['body'] }));
  if (Object.keys(data).length === 0) throw ApiError.badRequest('No valid fields to update');

  application.set(data);
  await application.save();
  res.json({ success: true, data: application });
});

export const updateStatus = asyncHandler(async (req, res) => {
  const application = await findOwned(req.params.id, req.user._id);
  application.status = req.body.status;
  await application.save();
  res.json({ success: true, data: application });
});

export const deleteApplication = asyncHandler(async (req, res) => {
  const application = await findOwned(req.params.id, req.user._id);
  await application.deleteOne();
  res.json({ success: true, message: 'Application deleted' });
});
