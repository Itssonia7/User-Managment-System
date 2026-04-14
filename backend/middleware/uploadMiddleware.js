const multer = require('multer');
const path = require('path');

// Configure how files are stored
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Save to our new uploads folder
  },
  filename: (req, file, cb) => {
    // Rename file to 'timestamp-originalname' to avoid overwriting files with the same name
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });
module.exports = upload;