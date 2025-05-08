import CameraCapture from "@/feauters/camera/Camera";
import {FileUploadTest} from "@/feauters/fileUpload/FileUploadTest";
import {SseTest} from "@/feauters/sse/SSETest";

export default function Home() {
    return (
        <div>
            <h1>Pomelo - анализ состава продуктов</h1>
            <CameraCapture />
            <SseTest />

            <hr/>

            <FileUploadTest />

        </div>
    );
}
