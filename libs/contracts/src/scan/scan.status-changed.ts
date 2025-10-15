export namespace ScanStatusChanged {
    export const topic = "scan.status-changed.event";

    export const Statuses = {
        INITIAL: 'initial',
        UPLOADING: 'uploading',
        CREATED: 'created',

        // Ingredients-recognition (by image)
        RECOGNITION_PENDING: 'recognition_pending',
        RECOGNIZING: 'recognizing',
        RECOGNITION_FAILED: 'recognition_failed',
        RECOGNIZED: 'recognized',

        // Ingredients-recognition (by composition text)
        AI_ANALYSIS_PENDING: 'ai_analysis_pending',
        AI_ANALYZING: 'ai_analyzing',
        AI_ANALYSIS_FAILED: 'ai_analysis_failed',
        AI_ANALYZED: 'ai_analyzed',

        // Product-analyser
        ANALYSIS_PENDING: 'analysis_pending',
        ANALYZING: 'analyzing',
        ANALYSIS_FAILED: 'analysis_failed',
        ANALYZED: 'analyzed',

        COMPLETED: 'completed',
        AI_ANALYSIS_COMPLETED: 'ai_analysis_completed',
        FAILED: 'failed', // TODO implement retries and failed status
    } as const;

    export type Statuses = typeof Statuses[keyof typeof Statuses];

    export class Payload {
        scanId: string;
        status: Statuses;
    }
}
