// firebase/storage.js
import { storage } from './config.js';
import {
    ref,
    uploadBytes,
    getDownloadURL,
    deleteObject,
    listAll,
    getMetadata
} from 'firebase/storage';

// =====================================================
// PRODUCT FILES
// =====================================================

export async function uploadProductFile(productId, file, path) {
    const storageRef = ref(storage, `products/${productId}/${path}`);
    await uploadBytes(storageRef, file);
    return await getDownloadURL(storageRef);
}

export async function uploadProductThumbnail(productId, file) {
    return uploadProductFile(productId, file, 'thumbnail.png');
}

export async function uploadProductBanner(productId, file) {
    return uploadProductFile(productId, file, 'banner.png');
}

export async function uploadProductPackage(productId, file) {
    return uploadProductFile(productId, file, 'package.zip');
}

export async function getProductFiles(productId) {
    const storageRef = ref(storage, `products/${productId}`);
    const result = await listAll(storageRef);
    const files = await Promise.all(
        result.items.map(async (item) => {
            const url = await getDownloadURL(item);
            const meta = await getMetadata(item);
            return { name: item.name, url, size: meta.size };
        })
    );
    return files;
}

export async function deleteProductFiles(productId) {
    const storageRef = ref(storage, `products/${productId}`);
    const result = await listAll(storageRef);
    await Promise.all(result.items.map(item => deleteObject(item)));
}