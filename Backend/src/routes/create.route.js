const express = require('express');
const createModel = require('../model/create.model')
const multer = require('multer');
const authMiddleware = require('../middleware/auth.middleware');
const {v4: uuidv4} = require('uuid')
const uploadfile = require('../service/storage.service');
const router = express.Router();


const upload = multer({storage:multer.memoryStorage()})

router.post('/create',authMiddleware,upload.single('image'),async(req,res)=>{
    const file = req.file;
    const base64ImageFile = new Buffer.from(file.buffer).toString('base64');
    console.log("file : ",file);
    const result = await uploadfile(file.buffer,`${uuidv4()}`)  // imagekit
    console.log(result.url)
    const fancyImage = await generateImage(base64ImageFile)   // gemini
    
})
module.exports = router;