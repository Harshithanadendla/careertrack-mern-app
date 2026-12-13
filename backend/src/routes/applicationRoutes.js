import { Router } from 'express';
import {
  createApplication,
  deleteApplication,
  getApplication,
  listApplications,
  updateApplication,
  updateStatus,
} from '../controllers/applicationController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { createRules, idRule, listRules, statusRules, updateRules } from '../validators/application.js';

const router = Router();

router.use(protect);

router.route('/').get(listRules, validate, listApplications).post(createRules, validate, createApplication);

router
  .route('/:id')
  .get(idRule, validate, getApplication)
  .put(updateRules, validate, updateApplication)
  .delete(idRule, validate, deleteApplication);

router.patch('/:id/status', statusRules, validate, updateStatus);

export default router;
