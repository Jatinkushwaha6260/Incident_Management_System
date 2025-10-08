

//--- FILE: routes/incidents.js ---
import express from 'express';
import { body } from 'express-validator';
import { protect } from '../middlewares/authMiddleware.js';
import { createIncident, listIncidents, getIncident, updateIncident } from '../controllers/incidentController.js';

const incidentRouter = express.Router();
//incidentRouter.use(protect);

incidentRouter.post('/', [ body('details').notEmpty(), body('priority').optional().isIn(['High','Medium','Low']) ] ,protect, createIncident);
incidentRouter.get('/',protect, listIncidents);
incidentRouter.get('/:id',protect, getIncident);
incidentRouter.put('/:id', protect ,updateIncident);

export default incidentRouter;

