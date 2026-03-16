const crypto = require('crypto');
const { Client, Storage, ID, Permission, Role } = require('node-appwrite');
const { File } = require('node-fetch-native-with-agent');
const { AppError } = require('../utils/errors');

const requiredVars = [
  'APPWRITE_ENDPOINT',
  'APPWRITE_PROJECT_ID',
  'APPWRITE_API_KEY',
  'APPWRITE_BUCKET_ID',
];

const ensureConfigured = () => {
  const missing = requiredVars.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    throw new AppError(
      `Appwrite is not configured. Missing env vars: ${missing.join(', ')}`,
      500
    );
  }
};

const buildClient = () => {
  ensureConfigured();
  return new Client()
    .setEndpoint(process.env.APPWRITE_ENDPOINT)
    .setProject(process.env.APPWRITE_PROJECT_ID)
    .setKey(process.env.APPWRITE_API_KEY);
};

const uploadProofFile = async (file, userId, skillId) => {
  if (!file?.buffer) throw new AppError('No file received', 400);

  const client = buildClient();
  const storage = new Storage(client);
  const fileHash = crypto.createHash('sha256').update(file.buffer).digest('hex');

  const uploaded = await storage.createFile(
    process.env.APPWRITE_BUCKET_ID,
    ID.unique(),
    new File([file.buffer], file.originalname, { type: file.mimetype }),
    [Permission.read(Role.any())]
  );

  const endpoint = process.env.APPWRITE_ENDPOINT.replace(/\/$/, '');
  const projectId = process.env.APPWRITE_PROJECT_ID;
  const bucketId = process.env.APPWRITE_BUCKET_ID;
  const fileId = uploaded.$id;

  const fileUrl = `${endpoint}/storage/buckets/${bucketId}/files/${fileId}/view?project=${encodeURIComponent(projectId)}`;
  const fileDownloadUrl = `${endpoint}/storage/buckets/${bucketId}/files/${fileId}/download?project=${encodeURIComponent(projectId)}`;

  return {
    type: 'upload',
    name: file.originalname,
    fileType: file.mimetype,
    fileUrl,
    fileDownloadUrl,
    fileHash,
    fileId,
    bucketId,
    size: uploaded.sizeOriginal,
    skillId,
    uploadedBy: userId,
  };
};

module.exports = {
  uploadProofFile,
};
