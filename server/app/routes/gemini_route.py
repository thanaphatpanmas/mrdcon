from fastapi import APIRouter, HTTPException, File, UploadFile, Form
from pydantic import BaseModel
import google.generativeai as genai
from PIL import Image
import io
from typing import Union

from app.configs.app_config import app_config

genai.configure(api_key=app_config.GEMINI_API_KEY)

router = APIRouter(prefix="/generate", tags=["Gemini"])


class QueryFormRequest(BaseModel):
    prompt: Union[str, None] = None


@router.post("/upload")
async def generate_content_upload(
    prompt: Union[str, None] = Form(None),
    image: UploadFile = File(None),
):
    contents = []

    if prompt:
        contents.append(prompt)

    if image:
        try:
            image_bytes = await image.read()
            pil_image = Image.open(io.BytesIO(image_bytes))
            contents.append(pil_image)
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Invalid image file: {e}")

    if not contents:
        raise HTTPException(status_code=400, detail="No prompt or image provided.")

    try:
        model = genai.GenerativeModel(app_config.GEMINI_MODEL)
        response = await model.generate_content_async(contents)

        if response.text:
            return {"markdown": response.text, "plain_text": response.text}
        else:
            return {
                "markdown": "ไม่มีผลลัพธ์",
                "full_response": response.to_dict(),
            }

    except Exception as e:
        print(f"Error during Gemini generation: {e}")
        raise HTTPException(status_code=500, detail=f"Gemini API error: {e}")
