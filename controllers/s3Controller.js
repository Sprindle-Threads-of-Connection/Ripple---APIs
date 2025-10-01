import AWS from "aws-sdk"
import dotenv from "dotenv"

dotenv.config()

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY,
  secretAccessKey: process.env.AWS_SECRET_KEY,
  region: process.env.AWS_REGION
});

export const getPresignedUrl = async (req, res) => {
    const { fileName, fileType } = req.query;

    const params = {
        Bucket: process.env.S3_BUCKET_NAME,
        Key: fileName,
        Expires: 60, // URL expires in 60 seconds
        ContentType: fileType
    };

    try{
        const url = await s3.getSignedUrlPromise("putObject", params)
        res.status(200).json({
            signed_url: url
        })
    } catch(err){
        res.status(500).json({error: "An error occurred while uploading the file"})
    }
}