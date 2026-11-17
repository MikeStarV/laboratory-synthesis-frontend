/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Body_laboratory_syntheses_save_draft_api_laboratory_syntheses_post } from '../models/Body_laboratory_syntheses_save_draft_api_laboratory_syntheses_post';
import type { LaboratorySynthesisLikeInput } from '../models/LaboratorySynthesisLikeInput';
import type { LaboratorySynthesisPublicationInput } from '../models/LaboratorySynthesisPublicationInput';
import type { LaboratorySynthesisResponse } from '../models/LaboratorySynthesisResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class LaboratorySynthesesService {
    /**
     * Laboratory Syntheses List
     * Опубликованные синтезы с фильтром длительности. Доступно гостю; признак автора зависит от сессии.
     * @returns LaboratorySynthesisResponse Successful Response
     * @throws ApiError
     */
    public static listLaboratorySyntheses({
        laboratorySynthesisMaxDuration,
    }: {
        laboratorySynthesisMaxDuration?: (number | null),
    }): CancelablePromise<Array<LaboratorySynthesisResponse>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/laboratory_syntheses',
            query: {
                'laboratory_synthesis_max_duration': laboratorySynthesisMaxDuration,
            },
            errors: {
                401: `Требуется действующая сессия`,
                403: `Чужая запись`,
                404: `Запись не найдена`,
                409: `Конфликт состояния`,
                422: `Validation Error`,
                503: `БД, Redis или MinIO недоступны`,
            },
        });
    }
    /**
     * Laboratory Syntheses Save Draft
     * Создать свой черновик с фото и видео в MinIO. Автор, статус и даты назначаются сервером.
     * @returns LaboratorySynthesisResponse Successful Response
     * @throws ApiError
     */
    public static saveLaboratorySynthesisDraft({
        formData,
    }: {
        formData: Body_laboratory_syntheses_save_draft_api_laboratory_syntheses_post,
    }): CancelablePromise<LaboratorySynthesisResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/laboratory_syntheses',
            formData: formData,
            mediaType: 'multipart/form-data',
            errors: {
                401: `Требуется действующая сессия`,
                403: `Чужая запись`,
                404: `Запись не найдена`,
                409: `Конфликт состояния`,
                422: `Validation Error`,
                503: `БД, Redis или MinIO недоступны`,
            },
        });
    }
    /**
     * Laboratory Syntheses Get Draft
     * Единственный черновик текущего пользователя; ID пользователя берётся из сессии Redis.
     * @returns LaboratorySynthesisResponse Successful Response
     * @throws ApiError
     */
    public static getLaboratorySynthesisDraft(): CancelablePromise<LaboratorySynthesisResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/laboratory_syntheses/draft',
            errors: {
                401: `Требуется действующая сессия`,
                403: `Чужая запись`,
                404: `Запись не найдена`,
                409: `Конфликт состояния`,
                503: `БД, Redis или MinIO недоступны`,
            },
        });
    }
    /**
     * Laboratory Syntheses Get Feed
     * Одна опубликованная карточка и признак лайка. next=true переключает на следующую с возвратом к первой.
     * @returns LaboratorySynthesisResponse Successful Response
     * @throws ApiError
     */
    public static getLaboratorySynthesisFeed({
        laboratorySynthesisId,
        next = false,
    }: {
        laboratorySynthesisId?: (number | null),
        next?: boolean,
    }): CancelablePromise<LaboratorySynthesisResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/laboratory_syntheses/feed',
            query: {
                'laboratory_synthesis_id': laboratorySynthesisId,
                'next': next,
            },
            errors: {
                401: `Требуется действующая сессия`,
                403: `Чужая запись`,
                404: `Запись не найдена`,
                409: `Конфликт состояния`,
                422: `Validation Error`,
                503: `БД, Redis или MinIO недоступны`,
            },
        });
    }
    /**
     * Laboratory Syntheses Get Feed
     * Одна опубликованная карточка и признак лайка. next=true переключает на следующую с возвратом к первой.
     * @returns LaboratorySynthesisResponse Successful Response
     * @throws ApiError
     */
    public static getLaboratorySynthesisFeedById({
        laboratorySynthesisId,
        next = false,
    }: {
        laboratorySynthesisId: (number | null),
        next?: boolean,
    }): CancelablePromise<LaboratorySynthesisResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/laboratory_syntheses/feed/{laboratory_synthesis_id}',
            path: {
                'laboratory_synthesis_id': laboratorySynthesisId,
            },
            query: {
                'next': next,
            },
            errors: {
                401: `Требуется действующая сессия`,
                403: `Чужая запись`,
                404: `Запись не найдена`,
                409: `Конфликт состояния`,
                422: `Validation Error`,
                503: `БД, Redis или MinIO недоступны`,
            },
        });
    }
    /**
     * Laboratory Syntheses Publish
     * Опубликовать свой черновик, задав описание, длительность и температуру. Повторная публикация запрещена.
     * @returns LaboratorySynthesisResponse Successful Response
     * @throws ApiError
     */
    public static publishLaboratorySynthesis({
        requestBody,
    }: {
        requestBody: LaboratorySynthesisPublicationInput,
    }): CancelablePromise<LaboratorySynthesisResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/laboratory_syntheses/draft/publication',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                401: `Требуется действующая сессия`,
                403: `Чужая запись`,
                404: `Запись не найдена`,
                409: `Конфликт состояния`,
                422: `Validation Error`,
                503: `БД, Redis или MinIO недоступны`,
            },
        });
    }
    /**
     * Laboratory Syntheses Remove
     * Логически удалить свой синтез. Чужая запись возвращает 403; физического удаления нет.
     * @returns void
     * @throws ApiError
     */
    public static removeLaboratorySynthesis({
        laboratorySynthesisId,
    }: {
        laboratorySynthesisId: number,
    }): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/laboratory_syntheses/{laboratory_synthesis_id}',
            path: {
                'laboratory_synthesis_id': laboratorySynthesisId,
            },
            errors: {
                401: `Требуется действующая сессия`,
                403: `Чужая запись`,
                404: `Запись не найдена`,
                409: `Конфликт состояния`,
                422: `Validation Error`,
                503: `БД, Redis или MinIO недоступны`,
            },
        });
    }
    /**
     * Laboratory Syntheses Set Like
     * Поставить (1) или снять (0) собственный лайк опубликованного синтеза; повторный вызов идемпотентен.
     * @returns LaboratorySynthesisResponse Successful Response
     * @throws ApiError
     */
    public static setLaboratorySynthesisLike({
        laboratorySynthesisId,
        requestBody,
    }: {
        laboratorySynthesisId: number,
        requestBody: LaboratorySynthesisLikeInput,
    }): CancelablePromise<LaboratorySynthesisResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/laboratory_syntheses/{laboratory_synthesis_id}/likes',
            path: {
                'laboratory_synthesis_id': laboratorySynthesisId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                401: `Требуется действующая сессия`,
                403: `Чужая запись`,
                404: `Запись не найдена`,
                409: `Конфликт состояния`,
                422: `Validation Error`,
                503: `БД, Redis или MinIO недоступны`,
            },
        });
    }
}
