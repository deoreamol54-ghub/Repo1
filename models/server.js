const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const TodoItem = require('./models/TodoItem');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/todoapp')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error(err));

app.post('/submittodoitem', async (req, res) => {
	    try {
		            const { itemName, itemDescription } = req.body;

		            if (!itemName || !itemDescription) {
				                return res.status(400).json({
							                message: 'itemName and itemDescription are required'
							            });
				            }

		            const todoItem = new TodoItem({
				                itemName,
				                itemDescription
				            });

		            await todoItem.save();

		            res.status(201).json({
				                message: 'Todo item saved successfully',
				                data: todoItem
				            });
		        } catch (error) {
				        res.status(500).json({
						            message: 'Server Error',
						            error: error.message
						        });
				    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
	    console.log(`Server running on port ${PORT}`);
});
