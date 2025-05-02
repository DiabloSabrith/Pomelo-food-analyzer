import json
import asyncio

class OCRService:
    def __init__(self):
        pass

    async def extract_text(self, photo_url, type = 'food'):
        """
        Extract text from the given image using OCR.
        :param photo_url: Path to the image file.
        :return: Extracted text.
        """

        print(f"Recognizing text on photo: {photo_url}")
        
        # Processing imitation
        await asyncio.sleep(3)  
        
        # Mock ocr result
        result = {
            "status": "recognized",
            "name": "Лимонад Bita Дюшес",
            "composition": "вода природная минеральная столовая питьевая; регулятор кислотности - лимонная кислота; комплексная пищевая добавка Смесь подсластителей (цикламат натрия, аспартам, сахаринат натрия, ацесульфам калия); ароматизатор натуральный Дюшес, консервант - бензоат натрия; комплексная пищевая добавка Раствор красителя Цвет шоколада (краситель: сахарный колер IV, E150d, консерванты: сорбат калия E202, бензоат натрия E211); ароматизатор Сахарный.",
        }

        # TODO: добавь выбрасывание ошибки, если result.composition == ""

        return result