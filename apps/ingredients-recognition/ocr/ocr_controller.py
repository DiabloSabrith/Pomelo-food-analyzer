from core.decorators import BaseController, EventPattern
from ocr.ocr_service import OCRService
from datetime import datetime
import time
import asyncio

class OCRController(BaseController):

    def __init__(self, kafka_connection):
        super().__init__(kafka_connection)
        self.ocr_service = OCRService()

    async def _send_status_update(self, scan_id: str, status: str):
        """
        Отправляет обновление статуса сканирования в Kafka.
        """
        await self.kafka_connection.send(
            "scan.status-changed.event",
            {
                "scanId": scan_id,
                "status": status
            }
        )

    @EventPattern("ingredients-recognition.ping.request")
    async def handle_ping(self, data):
        # print(f"Received ping message: {data}")
        pong_data = {
            "status": "up",
            "service": "ingredients-recognition",
            "requestTime": f"{round(time.time()*1000 - data['startTime'])}ms"
        }
        # print(f"Send pong reply: {pong_data}")

        return pong_data # Auto reply to .reply topic

    @EventPattern("scan.photo-submitted.event")
    async def handle_photo_submitted(self, data):
        print(f"Received scan.photo-submitted.event: {data}")
        scan_id = data['scanId']
        photo_url = data['photoUrl']
        type = data['type'] # food or cosmetic
        is_ai_analysis_available = data['isAiAnalysisAvailable']

        # Recognition is started
        await self._send_status_update(scan_id, "recognizing")

        try:
            recognition_result = await OCRService().extract_text(photo_url, type, is_ai_analysis_available)
            recognition_result["scanId"] = scan_id

            # Send recognition result
            await self.kafka_connection.send(
                "ingredients-recognition.recognized.event",
                recognition_result
            )

            # Recognition is started
            await self._send_status_update(scan_id, "recognized")

        except Exception as e:
            print("Something went wrong during text extraction:")
            print(e)

            # Recognition error
            await self._send_status_update(scan_id, "recognition_failed")

    @EventPattern("scan.composition-submitted.event")
    async def handle_composition_submitted(self, data):
        print(f"Received scan.composition-submitted.event: {data}")
        scan_id = data['scanId']
        composition = data['composition']
        type = data['type'] # food or cosmetic

        # AI Analysis is started
        await self._send_status_update(scan_id, "ai_analyzing")

        try:
            ai_analysis_result = await OCRService().analyze_composition(composition)
            ai_analysis_result["scanId"] = scan_id

            # Send AI analysis result
            await self.kafka_connection.send(
                "ingredients-recognition.ai-analysed.event",
                ai_analysis_result
            )

            # AI Analysis completed
            await self._send_status_update(scan_id, "ai_analyzed")

        except Exception as e:
            print("Something went wrong during composition AI analysis:")
            print(e)

            # AI Analysis error
            await self._send_status_update(scan_id, "ai_analysis_failed")
