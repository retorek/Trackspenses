const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

// Set up storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const userId = req.user.id;  // Available because isAuth runs before the upload
    // Date is computed per request (not once at server start)
    const folderDate = new Date().toISOString().split('T')[0];  // YYYY-MM-DD

    // Define the folder path: uploads/userId/date/
    const uploadDir = `uploads/${userId}/${folderDate}/`;

    // Create the directory if it doesn't exist (recursive to create all necessary subfolders)
    fs.mkdirSync(uploadDir, { recursive: true });

    cb(null, uploadDir);  // Set the directory to store files
  },

  filename: (req, file, cb) => {
    const userId = req.user.id;
    const fileExtension = path.extname(file.originalname).toLowerCase();  // Normalize extension

    // Name format: userId-YYYY-MM-DDTHHMMSSmmmZ-random.ext
    // The frontend rebuilds the file URL from the userId and date at the start of the name,
    // the random part makes two uploads in the same moment unique (no overwriting).
    const cleanDate = new Date().toISOString().replace(/[^\w\s-]/g, '');
    const randomPart = crypto.randomBytes(4).toString('hex');
    const newFileName = `${userId}-${cleanDate}-${randomPart}${fileExtension}`;
    req.filePath = newFileName;
    cb(null, newFileName);  // Save the file with the new unique name
  }
});

// Multer upload configuration
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024  // File size limit of 10MB
  },
  fileFilter: (req, file, cb) => {
    // Allow only specific file types
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (file && allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type'), false);
    }
  }
});

module.exports = upload;
