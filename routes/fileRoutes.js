import {Router} from 'express';
import { requireAuth } from '../middlewares/auth.js';
import { deleteFile, downloadFile, listFiles } from '../controllers/fileController.js';

const fileRoute = Router();

fileRoute.use(requireAuth);

fileRoute.get("/",listFiles);
fileRoute.get("/:id/download",downloadFile);
fileRoute.delete("/:id",deleteFile);

export default fileRoute;  