const express = require('express');
const router = express.Router();
const upload = require('multer')({ dest: 'uploads/' });

const { uploadInventory } = require('../controllers/uploadController');

router.post('/farmer-inventory', upload.single('file'), uploadInventory);

module.exports = router;