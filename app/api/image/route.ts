import { NextResponse } from "next/server";
import { HfInference } from "@huggingface/inference";

const HF_TOKEN = process.env.HUGGING_FACE_TOKEN;
const hf = new HfInference(HF_TOKEN);

export async function POST(req: Request) {
  try {
    const { prompt, amount = 1, resolution = "512x512" } = await req.json();

    if (!HF_TOKEN) {
      return new NextResponse("Hugging Face Token not configured", { status: 500 });
    }

    if (!prompt) {
      return new NextResponse("Prompt is required", { status: 400 });
    }

    const numImages = parseInt(String(amount), 10) || 1;
    const [width, height] = resolution.split('x').map(Number);

    const generateImage = async () => {
        const response = await hf.textToImage({
            model: "black-forest-labs/FLUX.1-schnell", // State of the art model
            inputs: prompt,
            parameters: {
                // @ts-ignore
                width: width,
                height: height,
            }
        });

        const arrayBuffer = await response.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const base64 = buffer.toString('base64');
        return {
            url: `data:image/jpeg;base64,${base64}`
        };
    };

    const images = [];
    for(let i=0; i<numImages; i++) {
        try {
            const img = await generateImage();
            images.push(img);
        } catch (err: any) {
            console.error(`HF Image Gen Error [${i}]:`, err.message);
            // If it's loading, we might want to wait or try a different model
            if (err.message?.includes("currently loading")) {
               throw new Error("Model is currently loading on Hugging Face. Please try again in a few seconds.");
            }
            if (images.length === 0) throw err;
        }
    }

    return NextResponse.json(images);

  } catch (error: any) {
    console.error('[IMAGE_ERROR]', error);
    return new NextResponse(error.message || "Internal Error", { status: 500 });
  }
}