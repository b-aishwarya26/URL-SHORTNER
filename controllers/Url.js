import { nanoid } from "nanoid";
import UrlModel from "../models/Url.js";


export async function generateShortUrl(req, res) {
    try{
        const { originalUrl } = req.body;
        if (!originalUrl) {
            return res.status(400).send({ message: 'Original URL is required' });
        }
    
        const shortId = nanoid(10);

        // SAVE IT TO THE DB
        const dataToSave = new UrlModel({originalUrl,shortId});
        await dataToSave.save();

        res.status(201).send({ shortUrl : `${req.protocol}://${req.get('host')}/${shortId}` });

    } catch (error) {
        res
            .status(500)
            .send({ message: 'Error generating short URL', errString: error.message });
    }
}

export async function redirectToUrl(req, res) {
    try {
        const { shortId } = req.params;
        if (!shortId) {
            return res.status(400).send({ message: 'Short ID is required' });
        }
        const url = await UrlModel.findOne({ shortId: shortId });
        if (url) {
            return res.redirect(url.originalUrl);
        }
        else {
            return res.status(404).send({ message: 'URL not found' });
        }
    } catch (error) {
        return res
            .status(500)
            .send({ message: 'Error redirecting to URL', errString: error.message });

    }   
}