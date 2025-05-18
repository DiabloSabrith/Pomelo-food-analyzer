import json
import asyncio
import re
import os
from uuid import uuid4
from llama_parse import LlamaParse
from dotenv import load_dotenv

# load_dotenv()

class OCRService:
    def __init__(self):
        api_key = os.getenv("OCR_API_KEY")
        self.parser = LlamaParse(
            api_key=api_key,
            language="ru",
            result_type="markdown",
            disable_ocr=False,
            skip_diagonal_text=True
        )

    async def extract_text(self, photo_url, type='food'):
        """
        Extract text from the given image using OCR and parse product information.
        :param photo_url: Path to the image file.
        :param type: Type of content to extract (default: 'food').
        :return: Parsed product information.
        """
        print(f"Recognizing text on photo: {photo_url}")

        return {
            "name": 'Лимонад BITA ДЮШЕС',
            "composition": 'вода природная минеральная столовая питьевая; регулятор кислотности - лимонная кислота; комплексная пищевая добавка Смесь подсластителей (цикламат натрия, аспартам, сахаринат натрия, ацесульфам калия); ароматизатор натуральный Дюшес, консервант - бензоат натрия; комплексная пищевая добавка Раствор красителя Цвет шоколада (краситель: сахарный колер IV, E150d, консерванты: сорбат калия E202, бензоат натрия E211); ароматизатор Сахарный.',
            "energy_value": {"weight": "100г", "kcal": 0, "protein": 0.0, "fat": 0.0, "carbohydrates": 0.0}
        }

        try:
#             photo_url = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOStmHOLzeWwHmq0eQSyD8Z5J3obS_f8fN6w&s"
#             photo_url = "https://tornado.shop/images/detailed/83/P1803179.jpg"
            ocr_result = self.parser.load_data(photo_url)
            text = "\n".join([doc.text_resource.text for doc in ocr_result])
            print(text)

            result = self.parse_product_info(text)

            if not result["composition"]:
                raise ValueError("Composition is empty")

            return result

        except Exception as e:
            raise Exception(f"Error processing image: {str(e)}")

    def parse_product_info(self, text):
        name_match = re.search(r'^#?\s*(.*?)\s*(?=(?:#?\s*Состав|$))', text, re.MULTILINE | re.DOTALL)
        name = name_match.group(1).strip() if name_match else ""

        composition_match = re.search(r'Состав:\s*([^.]*?)(?:\.\s*(?:Продукт может|В состав входят|$))', text,
                                      re.MULTILINE | re.DOTALL)
        composition = composition_match.group(1).strip() if composition_match else ""

        energy_value = {
            "weight": "100г",
            "kcal": 0,
            "protein": 0.0,
            "fat": 0.0,
            "carbohydrates": 0.0
        }

        protein_match = re.search(r'Белки\s*\|?\s*(\d+,\d)\s*г', text)
        if protein_match:
            energy_value["protein"] = float(protein_match.group(1).replace(",", "."))

        fat_match = re.search(r'Жиры\s*\|?\s*(\d+,\d)\s*г', text)
        if fat_match:
            energy_value["fat"] = float(fat_match.group(1).replace(",", "."))

        carbs_match = re.search(r'Углеводы\s*\|?\s*(\d+,\d)\s*г', text)
        if carbs_match:
            energy_value["carbohydrates"] = float(carbs_match.group(1).replace(",", "."))

        kcal_match = re.search(r'Энергетическая ценность.*?(\d+)\s*ккал', text)
        if kcal_match:
            energy_value["kcal"] = int(kcal_match.group(1))

        return {
            "name": name,
            "composition": composition,
            "energy_value": energy_value
        }


