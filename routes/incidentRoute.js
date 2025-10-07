

//--- FILE: routes/incidents.js ---
import express from 'express';
import { body } from 'express-validator';
import { protect } from '../middlewares/authMiddleware.js';
import { createIncident, listIncidents, getIncident, updateIncident } from '../controllers/incidentController.js';

const incidentRouter = express.Router();
incidentRouter.use(protect);

incidentRouter.post('/', [ body('details').notEmpty(), body('priority').optional().isIn(['High','Medium','Low']) ], createIncident);
incidentRouter.get('/', listIncidents);
incidentRouter.get('/:id', getIncident);
incidentRouter.put('/:id', updateIncident);

export default incidentRouter;

