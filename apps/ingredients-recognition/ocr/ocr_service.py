import os
import openai
import json
from .prompts import *
from .schemas import PRODUCT_INFO_SCHEMA, AI_ANALYSIS_SCHEMA

class OCRService:
    def __init__(self):
        self.client = openai.AsyncOpenAI(
            base_url="https://openrouter.ai/api/v1", 
            api_key=os.getenv("OPENROUTER_API_KEY"))

    def _parse_json_response(self, content: str) -> dict:
        content = content.strip()

        # Remove ```json and ``` from content
        if content.startswith("```json"):
            content = content[7:-3].strip()
        elif content.startswith("```"):
            content = content[3:-3].strip()

        try:
            return json.loads(content)
        except json.JSONDecodeError as e:
            raise ParseError(f"JSON decode error: {str(e)}")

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

            content = response.choices[0].message.content
            data = self._parse_json_response(content)

            print(f"OCR result: {data}")

            return data

        except Exception as e:
            raise Exception(f"Error during image recognition: {str(e)}")

    async def analyze_composition(self, composition: str) -> dict:
        """
        Анализирует текст состава продукта и возвращает JSON с ИИ-анализом.
        В случае ошибки возвращает пустую строку в поле aiAnalysis.
        """

        try:
            response = await self.client.chat.completions.create(
                model="google/gemini-2.5-flash-lite",
                messages=[
                    {
                        "role": "system",
                        "content": ANALYSIS_PROMPT
                    },
                    {
                        "role": "user",
                        "content": f"Проанализируй состав продукта:\n\n{composition}"
                    }
                ],
                response_format={
                    "type": "json_schema",
                    "json_schema": AI_ANALYSIS_SCHEMA
                }
            )

            content = response.choices[0].message.content
            data = content

            print(f"AI Analysis result: {data}")

            return {"aiAnalysis": data}

        except Exception as e:
            print("Something went wrong during composition analysing:")
            print(e)
            return {"aiAnalysis": ""}
