import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a name']
    },
    email: {
        type: String,
        required: [true, 'Please add an email'],
        unique: true
    },
    password: {
        type: String,
        required: [true, 'Please add a password']
    },
    plan: {
        type: String,
        enum: ['free', 'premium'],
        default: 'free'
    }
}, {
    timestamps: true
});

const User = mongoose.model('User', userSchema);
export default User;
