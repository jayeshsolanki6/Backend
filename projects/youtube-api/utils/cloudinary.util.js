import cloudinary from "../config/cloudinary.config.js";

export const uploadImage = async (imagebuffer) => {
    try {
        const image = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream((error, result) => {
                if (error) reject(error);
                else resolve(result);
            }).end(imagebuffer);
        })
        return image;
    } catch (error) {
        return {
            error,
            message: "Error uploading image"
        }
    }
}