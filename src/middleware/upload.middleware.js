import multer from "multer";
import { Cloudflare} from "cloudflare";


const storage = multer.diskStorage({
    destination: (req, res, cb)=>{
        cb(null, "uploads/")
    },
    filename: (req, file, cb)=>{
        cb(null, file.originalname)
    }
});


// delete file after upload to storage bucket
const deletefile = (filepath) =>{
  fs.unlink(filepath, (err)=>{
    if(err){
        return err.message;
    }
    return true;
  })
}
const upload = multer({storage});

export {upload, deletefile};