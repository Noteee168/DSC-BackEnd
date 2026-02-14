import { prisma } from "../libs/prisma.js";

export const getCourses = async  (req, res) => { 
  try  {    
    const course = await prisma.course.findMany();

    res.status(200).json(course);    
} catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

export const createCourses = async  (req, res) => { 
  try  {    
    const course = await prisma.course.create({
        data: {
            name: req.body.name,
            Description: req.body.Description
        }
    });

    res.status(200).json(course);    
} catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

export const updateCourses = async  (req, res) => { 
  try  {    
    const course = await prisma.course.update({
        data: {
            name: req.body.name,
            Description: req.body.Description
        },
        where: {
            id: parseInt(req.params.id)
        }
    });

    res.status(200).json(course);    
} catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

export const deleteCourses = async  (req, res) => { 
  try  {    
    const course = await prisma.course.delete({
        where: {
            id: parseInt(req.params.id)
        }
    });

    res.status(200).json(course);    
} catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};