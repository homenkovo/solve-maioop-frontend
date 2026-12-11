import axios, { AxiosRequestConfig } from 'axios';

export const AXIOS_INSTANCE = axios.create({
    baseURL: 'http://localhost:5040',
});

export const customInstance = <T>(
    url: string,
    config?: AxiosRequestConfig,
): Promise<T> => {
    const controller = new AbortController();

    const promise = AXIOS_INSTANCE({
        ...config,
        url,
        signal: controller.signal,
    }).then(({ data }) => data);

    // @ts-ugnore
    promise.cancel = () => {
        controller.abort();
    };

    return promise;
};

