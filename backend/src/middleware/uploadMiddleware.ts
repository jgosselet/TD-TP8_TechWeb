import multer from 'multer';
import path from 'path';

// Définir où stocker les fichiers
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Le dossier 'uploads/' doit exister à la racine de 'backend/'
    cb(null, 'uploads/'); 
  },
  filename: (req, file, cb) => {
    // Créer un nom de fichier unique pour éviter les conflits
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// Filtrer pour n'accepter que les images
const fileFilter = (req: any, file: any, cb: any) => {
  const allowedTypes = /jpeg|jpg|png|gif/;
  const mimetype = allowedTypes.test(file.mimetype);
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());

  if (mimetype && extname) {
    return cb(null, true);
  }
  cb(new Error('Erreur: Le fichier doit être une image (jpeg, jpg, png, gif)'));
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 1024 * 1024 * 5 } // Limite à 5MB
});

export default upload;