const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('./cloudinary');

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'college-erp-submissions',
    resource_type: 'auto' // allows pdf, docx, images, etc.
  }
});

const upload = multer({ storage });

module.exports = upload;