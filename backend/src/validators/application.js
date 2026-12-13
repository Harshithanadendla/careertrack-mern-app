import { body, param, query } from 'express-validator';
import { APPLICATION_STATUSES, INTERVIEW_ROUNDS, JOB_TYPES } from '../models/Application.js';

export const idRule = [param('id').isMongoId().withMessage('Invalid application id')];

const optionalDate = (field) =>
  body(field)
    .optional({ values: 'null' })
    .custom((value) => value === '' || !Number.isNaN(Date.parse(value)))
    .withMessage(`${field} must be a valid date`);

const sharedRules = (isUpdate) => {
  const req = (chain) => (isUpdate ? chain.optional() : chain);
  return [
    req(body('companyName'))
      .isString().withMessage('Company name is required')
      .trim()
      .isLength({ min: 1, max: 100 }).withMessage('Company name must be 1-100 characters'),
    req(body('jobRole'))
      .isString().withMessage('Job role is required')
      .trim()
      .isLength({ min: 1, max: 100 }).withMessage('Job role must be 1-100 characters'),
    body('jobType').optional().isIn(JOB_TYPES).withMessage(`Job type must be one of: ${JOB_TYPES.join(', ')}`),
    body('location').optional().isString().trim().isLength({ max: 100 }).withMessage('Location is too long'),
    req(body('applicationDate'))
      .custom((value) => !Number.isNaN(Date.parse(value)))
      .withMessage('Application date must be a valid date'),
    body('status').optional().isIn(APPLICATION_STATUSES).withMessage(`Status must be one of: ${APPLICATION_STATUSES.join(', ')}`),
    optionalDate('interviewDate'),
    body('interviewRound')
      .optional({ values: 'falsy' })
      .isIn(INTERVIEW_ROUNDS).withMessage(`Interview round must be one of: ${INTERVIEW_ROUNDS.join(', ')}`),
    body('notes').optional().isString().isLength({ max: 2000 }).withMessage('Notes must be at most 2000 characters'),
  ];
};

export const createRules = sharedRules(false);
export const updateRules = [...idRule, ...sharedRules(true)];

export const statusRules = [
  ...idRule,
  body('status').isIn(APPLICATION_STATUSES).withMessage(`Status must be one of: ${APPLICATION_STATUSES.join(', ')}`),
];

export const listRules = [
  query('search').optional().isString().isLength({ max: 100 }),
  query('status').optional().isIn(['All', ...APPLICATION_STATUSES]).withMessage('Invalid status filter'),
  query('jobType').optional().isIn(['All', ...JOB_TYPES]).withMessage('Invalid job type filter'),
  query('sort').optional().isIn(['newest', 'oldest', 'company', 'interview']).withMessage('Invalid sort option'),
  query('page').optional().isInt({ min: 1 }).toInt(),
  query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
];
