import {BASE_IMAGE_URL} from "@/constants/base_url";

export const buildUrlImage = (path, size='w342') => {
    return `${BASE_IMAGE_URL}/${size}${path}`
}

export const buildUrlBackdrop = (path, size='original') => {
    return `${BASE_IMAGE_URL}/${size}${path}`
}