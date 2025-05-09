import { Camera } from "@/features/camera";
import { FileUploadTest } from "@/features/fileUpload/FileUploadTest";
import { SseTest } from "@/features/sse/SSETest";

export default function Home() {
    return (
        <div>
            <h1>Pomelo - анализ состава продуктов</h1>
            <Camera/>
            <SseTest/>

            <hr/>

            <FileUploadTest/>

        </div>
    );
}
