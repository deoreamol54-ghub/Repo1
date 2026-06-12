const mongoose = require('mongoose');

const todoItemSchema = new mongoose.Schema({
	    itemName: {
		            type: String,
		            required: true
		        },
	    itemDescription: {
		            type: String,
		            required: true
		        }
}, {
	    timestamps: true
});

module.exports = mongoose.model('TodoItem', todoItemSchema);
