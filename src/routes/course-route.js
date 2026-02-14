import express from 'express';
import { createCourses, deleteCourses, getCourses, updateCourses } from '../controllers/course-controller.js';

const router = express.Router();

router.get('/courses', getCourses);
router.post('/courses', createCourses);
router.put('/courses/:id', updateCourses);
router.delete('/courses/:id', deleteCourses);

export default router;