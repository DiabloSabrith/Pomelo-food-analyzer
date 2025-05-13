import { Camera } from "@/features/camera";
import { FileUploadTest } from "@/features/fileUpload/FileUploadTest";
import { SseTest } from "@/features/sse/SSETest";
import { NextPage } from "next";
import React from 'react';
import {Scanner} from "@/pages/scanner/ui/Scanner";

export const ScannerPage: NextPage = ({}) => {
    return (
        <div>
            <Scanner />
        </div>
    );
}