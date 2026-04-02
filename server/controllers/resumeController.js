import Resume from '../models/Resume.js';

// @desc    Get resumes
// @route   GET /api/resumes
// @access  Private
export const getResumes = async (req, res) => {
    try {
        const resumes = await Resume.find({ userId: req.user.id });
        res.status(200).json(resumes);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get single resume
// @route   GET /api/resumes/:id
// @access  Private
export const getResume = async (req, res) => {
    try {
        const resume = await Resume.findById(req.params.id);

        if (!resume) {
            res.status(404);
            throw new Error('Resume not found');
        }

        // Check for user
        if (!req.user) {
            res.status(401);
            throw new Error('User not found');
        }

        // Make sure the logged in user matches the resume user
        if (resume.userId.toString() !== req.user.id) {
            res.status(401);
            throw new Error('User not authorized');
        }

        res.status(200).json(resume);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Create resume
// @route   POST /api/resumes
// @access  Private
export const createResume = async (req, res) => {
    try {
        const { title, template, content } = req.body;

        if (!title) {
            res.status(400);
            throw new Error('Please add a text field');
        }

        const resume = await Resume.create({
            title,
            template: template || 'modern',
            content: content || {},
            userId: req.user.id,
        });

        res.status(201).json(resume);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update resume
// @route   PUT /api/resumes/:id
// @access  Private
export const updateResume = async (req, res) => {
    try {
        const resume = await Resume.findById(req.params.id);

        if (!resume) {
            res.status(404);
            throw new Error('Resume not found');
        }

        // Check for user
        if (!req.user) {
            res.status(401);
            throw new Error('User not found');
        }

        // Make sure the logged in user matches the resume user
        if (resume.userId.toString() !== req.user.id) {
            res.status(401);
            throw new Error('User not authorized');
        }

        const updatedResume = await Resume.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json(updatedResume);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete resume
// @route   DELETE /api/resumes/:id
// @access  Private
export const deleteResume = async (req, res) => {
    try {
        const resume = await Resume.findById(req.params.id);

        if (!resume) {
            res.status(404);
            throw new Error('Resume not found');
        }

        // Check for user
        if (!req.user) {
            res.status(401);
            throw new Error('User not found');
        }

        // Make sure the logged in user matches the resume user
        if (resume.userId.toString() !== req.user.id) {
            res.status(401);
            throw new Error('User not authorized');
        }

        await resume.deleteOne();

        res.status(200).json({ id: req.params.id });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
