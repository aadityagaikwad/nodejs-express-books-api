const express = require('express');
const bookController = require('../controllers/bookController');
const router = express.Router();

router.get('/', bookController.getBooks);
router.post('/createBook', bookController.createBooks);
router.put('/updateBook/:id', bookController.updateBooks);
router.delete('/deleteBook/:id', bookController.deleteBooks);

module.exports = router;