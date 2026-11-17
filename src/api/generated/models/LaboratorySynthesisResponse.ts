/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { LaboratorySynthesisStatus } from './LaboratorySynthesisStatus';
import type { LaboratorySynthesisUserResponse } from './LaboratorySynthesisUserResponse';
export type LaboratorySynthesisResponse = {
    laboratory_synthesis_id: number;
    laboratory_synthesis_name: string;
    laboratory_synthesis_description: (string | null);
    laboratory_synthesis_duration_minutes: (number | null);
    laboratory_synthesis_temperature_celsius: (number | null);
    laboratory_synthesis_status: LaboratorySynthesisStatus;
    laboratory_synthesis_image_key: (string | null);
    laboratory_synthesis_video_key: (string | null);
    laboratory_synthesis_image_url: (string | null);
    laboratory_synthesis_video_url: (string | null);
    laboratory_synthesis_created_at: string;
    laboratory_synthesis_formed_at: (string | null);
    laboratory_synthesis_creator: LaboratorySynthesisUserResponse;
    laboratory_synthesis_is_creator: LaboratorySynthesisResponse.laboratory_synthesis_is_creator;
    laboratory_synthesis_liked: LaboratorySynthesisResponse.laboratory_synthesis_liked;
    laboratory_synthesis_likes_count: number;
};
export namespace LaboratorySynthesisResponse {
    export enum laboratory_synthesis_is_creator {
        '_0' = 0,
        '_1' = 1,
    }
    export enum laboratory_synthesis_liked {
        '_0' = 0,
        '_1' = 1,
    }
}
