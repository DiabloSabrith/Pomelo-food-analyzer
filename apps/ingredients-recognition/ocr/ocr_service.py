import os
import openai
import json
from .prompts import *
from .schemas import PRODUCT_INFO_SCHEMA

class OCRService:
    def __init__(self):
        self.client = openai.AsyncOpenAI(
            base_url="https://openrouter.ai/api/v1", 
            api_key=os.getenv("OPENROUTER_API_KEY"))

    async def extract_text(self, photo_url: str, type: str = 'food', is_ai_analysis_available: bool = False) -> dict:
        """
        Обрабатывает изображение с упаковкой продукта и возвращает JSON с названием, составом и пищевой ценностью.
        """

        try:
            response = await self.client.chat.completions.create(
                model="google/gemini-2.5-flash-lite",
                messages=[
                    {
                        "role": "system",
                        "content": EXTRACT_COMPOSITION_OCR_PROMPT
                    },
                    {
                        "role": "user",
                        "content": [
                            {
                                "type": "text",
                                "text": "Извлеки данные с упаковки:"
                            },
                            {
                                "type": "image_url",
                                "image_url": {
                                    "url": photo_url,
                                    "detail": "auto"
                                }
                            }
                        ]
                    }
                ],
                response_format={
                    "type": "json_schema",
                    "json_schema": PRODUCT_INFO_SCHEMA
                }
            )

            if is_ai_analysis_available:
                analysis_response = await self.client.chat.completions.create(
                    model="google/gemini-2.0-flash-001",
                    messages=[
                        {
                            "role": "system",
                            "content": ANALYSIS_PROMPT
                        },
                        {
                            "role": "user",
                            "content": [
                                {
                                    "type": "text",
                                    "text": "Анализируй фотографию упаковки продукта:"
                                },
                                {
                                    "type": "image_url",
                                    "image_url": {
                                        "url": photo_url,
                                        "detail": "auto"
                                    }
                                }
                            ]
                        }
                    ]
                )
                analysis_content = analysis_response.choices[0].message.content.strip()

            else:
                analysis_content = None

            content = response.choices[0].message.content.strip()

            # Remove ```json and ``` from the content
            if content.startswith("```json"):
                content = content[7:-3].strip()

            if not content.startswith("{"):
                raise ValueError("Not valid JSON:\n" + content)


            data = json.loads(content)

            # Add AI analysis to the JSON
            data["aiAnalysis"] = analysis_content

            print(data)

            return data

        except Exception as e:
            raise Exception(f"Error during image recognition: {str(e)}")
