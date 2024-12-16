const multer = require('multer');
const path = require('path');
const fs = require('fs');

var currentDate = new Date()
currentDate = currentDate.toISOString();

// Set up storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const userId = req.user.id;  // Assuming user ID is available in the request (after authentication)
    const folderDate = currentDate.split('T')[0];  // Get current date in YYYY-MM-DD format

    // Define the folder path: uploads/userId/date/
    const uploadDir = `uploads/${userId}/${folderDate}/`;

    // Create the directory if it doesn't exist (recursive to create all necessary subfolders)
    if (!fs.existsSync(uploadDir)) {
        console.log('Directory does not exist, creating:', uploadDir);
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    cb(null, uploadDir);  // Set the directory to store files
  },

  filename: (req, file, cb) => {
    const userId = req.user.id;  // Assuming user ID is available in the request (after authentication)

    // Generate a unique file name with userId-date-timestamp.extension
    const fileExtension = path.extname(file.originalname).toLowerCase();  // Normalize extension

    // Remove unwanted characters like `T` and `Z` from the date string, or use timestamp-based naming
    const fileNameBase = `${userId}-${currentDate.replace(/[^\w\s-]/g, '')}`;  // Clean date string
    const newFileName = `${fileNameBase}${fileExtension}`;  // Include extension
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
      } else if (!file) {
        cb(null, true); // Allow the request to proceed without a file
      } else {
        cb(new Error('Invalid file type'), false);
      }
  }
});

module.exports = upload;