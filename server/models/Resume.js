import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    title: {
        type: String,
        required: [true, 'Please add a title for your resume']
    },
    template: {
        type: String,
        required: true,
        default: 'modern'
    },
    content: {
        type: mongoose.Schema.Types.Mixed, // Storing unstructured JSON content for the resume
        default: {}
    }
}, {
    timestamps: true
});

const Resume = mongoose.model('Resume', resumeSchema);
export default Resume;
