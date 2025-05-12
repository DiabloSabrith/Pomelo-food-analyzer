import { Camera } from "@/features/camera";
import { FileUploadTest } from "@/features/fileUpload/FileUploadTest";
import { SseTest } from "@/features/sse/SSETest";
import { NextPage } from "next";
import React from 'react';

export const ScannerTestPage: NextPage = ({}) => {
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