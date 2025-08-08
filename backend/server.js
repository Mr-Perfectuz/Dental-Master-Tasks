const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('uploads'));

// File storage configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1E9)}-${file.originalname}`;
        cb(null, uniqueName);
    }
});

const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'application/pdf') {
            cb(null, true);
        } else {
            cb(new Error('Only PDF files are allowed!'), false);
        }
    },
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB limit
    }
});

// In-memory file metadata storage (in production, use a database)
let fileMetadata = [];

// Load existing metadata from file if it exists
const metadataFile = path.join(__dirname, 'fileMetadata.json');
try {
    if (fs.existsSync(metadataFile)) {
        fileMetadata = JSON.parse(fs.readFileSync(metadataFile, 'utf8'));
    }
} catch (error) {
    console.log('No existing metadata file found, starting fresh');
}

// Save metadata to file
const saveMetadata = () => {
    fs.writeFileSync(metadataFile, JSON.stringify(fileMetadata, null, 2));
};

// API Routes

// Upload file
app.post('/api/files/upload', upload.single('file'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const { title, description } = req.body;

        if (!title || !description) {
            return res.status(400).json({ error: 'Title and description are required' });
        }

        const fileId = uuidv4();
        const fileData = {
            id: fileId,
            title: title,
            description: description,
            filename: req.file.filename,
            originalName: req.file.originalname,
            size: req.file.size,
            uploadDate: new Date().toISOString(),
            downloadCount: 0
        };

        fileMetadata.push(fileData);
        saveMetadata();

        res.status(201).json({
            message: 'File uploaded successfully',
            file: fileData
        });
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ error: 'Upload failed' });
    }
});

// Get all files
app.get('/api/files', (req, res) => {
    try {
        const files = fileMetadata.map(file => ({
            id: file.id,
            title: file.title,
            description: file.description,
            originalName: file.originalName,
            size: file.size,
            uploadDate: file.uploadDate,
            downloadCount: file.downloadCount
        }));

        res.json(files);
    } catch (error) {
        console.error('Error fetching files:', error);
        res.status(500).json({ error: 'Failed to fetch files' });
    }
});

// Get file details
app.get('/api/files/:id', (req, res) => {
    try {
        const file = fileMetadata.find(f => f.id === req.params.id);

        if (!file) {
            return res.status(404).json({ error: 'File not found' });
        }

        res.json(file);
    } catch (error) {
        console.error('Error fetching file details:', error);
        res.status(500).json({ error: 'Failed to fetch file details' });
    }
});

// Download file
app.get('/api/files/:id/download', (req, res) => {
    try {
        const file = fileMetadata.find(f => f.id === req.params.id);

        if (!file) {
            return res.status(404).json({ error: 'File not found' });
        }

        const filePath = path.join(__dirname, 'uploads', file.filename);

        if (!fs.existsSync(filePath)) {
            return res.status(404).json({ error: 'File not found on disk' });
        }

        // Increment download count
        file.downloadCount++;
        saveMetadata();

        res.download(filePath, file.originalName);
    } catch (error) {
        console.error('Error downloading file:', error);
        res.status(500).json({ error: 'Download failed' });
    }
});

// Delete file
app.delete('/api/files/:id', (req, res) => {
    try {
        const fileIndex = fileMetadata.findIndex(f => f.id === req.params.id);

        if (fileIndex === -1) {
            return res.status(404).json({ error: 'File not found' });
        }

        const file = fileMetadata[fileIndex];
        const filePath = path.join(__dirname, 'uploads', file.filename);

        // Delete file from disk
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        // Remove from metadata
        fileMetadata.splice(fileIndex, 1);
        saveMetadata();

        res.json({ message: 'File deleted successfully' });
    } catch (error) {
        console.error('Error deleting file:', error);
        res.status(500).json({ error: 'Delete failed' });
    }
});

// Public share link
app.get('/share/:id', (req, res) => {
    try {
        const file = fileMetadata.find(f => f.id === req.params.id);

        if (!file) {
            return res.status(404).json({ error: 'File not found' });
        }

        const filePath = path.join(__dirname, 'uploads', file.filename);

        if (!fs.existsSync(filePath)) {
            return res.status(404).json({ error: 'File not found on disk' });
        }

        // Increment download count
        file.downloadCount++;
        saveMetadata();

        res.download(filePath, file.originalName);
    } catch (error) {
        console.error('Error sharing file:', error);
        res.status(500).json({ error: 'Share failed' });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({ error: 'File too large. Maximum size is 10MB.' });
        }
    }

    if (error.message === 'Only PDF files are allowed!') {
        return res.status(400).json({ error: 'Only PDF files are allowed!' });
    }

    console.error('Server error:', error);
    res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
    console.log(`File Repository Server running on port ${PORT}`);
    console.log(`Upload directory: ${path.join(__dirname, 'uploads')}`);
});
