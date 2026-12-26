import { getMimeType, sanitizeFilenameWithExtension } from "../data/assets.js";
import { FileRecord } from "../models/FileRecord.model.js";

//for read the file
export async function readPrivateFile(fileRecord){
    if(!fileRecord) throw new Error("File record required");
    if(fileRecord.data && Buffer.isBuffer(fileRecord.data)){
        return fileRecord.data;
    }

    const doc = await FileRecord.findById(fileRecord._id).select("+data");
    if(!doc?.data) throw new Error("File content not found in database");
    return doc.data;

}

//for delete the file 
export async function deletePrivateFile(fileRecord) {
    if(!fileRecord?._id) return;
    await FileRecord.deleteOne({_id: fileRecord._id});  
}


//for save the files
export async function savePrivateFile({userId, taskId = null, botId = null, originalName, mimeType, format, buffer}){
    if(!buffer || Buffer.isBuffer(buffer)) throw new Error("A valid buffer is required");

    const {safeName, format : resolvedFormat} = sanitizeFilenameWithExtension(originalName,format || "text");

    return FileRecord.create({
        userId,
        botId,
        taskId,
        originalName: safeName,
        mimeType: mimeType || getMimeType(safeName),
        format: resolvedFormat,
        size: buffer.length,
        data: buffer
    })
}