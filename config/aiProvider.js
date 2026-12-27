import { createOpenRouter } from "@openrouter/ai-sdk-provider";

export function getLanguageModel(){
    const apikey = process.env.OPENROUTER_API_KEY;

    if(!apikey){
        console.log("OPENROUTER_API_KEY not provided.");
    }
    
    const baseURL = process.env.OPENROUTER_BASE_URL;
    const openrouter = createOpenRouter({apikey, ...(baseURL ? {baseURL} : {})});

    return openrouter(process.env.OPENROUTER_TEXT_MODEL_NAME);
}

export function getImageModel(){
    const apikey = process.env.OPENROUTER_API_KEY;

    if(!apikey){
        console.log("OPENROUTER_API_KEY not provided.");
    }    
    const baseURL = process.env.OPENROUTER_BASE_URL;
    const openrouter = createOpenRouter({apikey, ...(baseURL ? {baseURL} : {})});
    
    return openrouter.imageModel(process.env.OPENROUTER_IMAGE_MODEL_NAME);
}