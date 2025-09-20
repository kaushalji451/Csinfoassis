const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const taskSchema = new Schema({
    agentId: { type: Schema.Types.ObjectId, ref: 'Agent', required: true },
    firstName: { type: String, required: true },
    phone: { type: String, required: true },
    notes: { type: String }
}, {
    timestamps: true
});

// agentId, firstName, phone, notes

module.exports = mongoose.model('Task', taskSchema);