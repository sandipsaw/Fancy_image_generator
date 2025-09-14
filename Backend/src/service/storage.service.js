const ImageKit = require("imagekit");

const imagekit = new ImageKit({
    publicKey : process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint :process.env.IMAGEKIT_URL_ENDPOINT,
});

const uploadfile = async(file,filename) =>{
    const respone = await imagekit.upload({
        file:file,
        fileName:filename,
        folder:"social_images"
    })
    return respone;
}
module.exports = uploadfile;