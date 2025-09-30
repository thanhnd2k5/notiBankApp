import AsyncStorage from '@react-native-async-storage/async-storage';

export const removeAuthToken = (): void => {
    AsyncStorage.removeItem('token');
}

export const setAuthToken = (token: string): void => {
    AsyncStorage.setItem('token', token);
}

export const getAuthToken = (): Promise<string | null> => {
    return AsyncStorage.getItem('token');
}

export const hasAuthToken = (): boolean => {
    return !!getAuthToken();
}

export const removeItem = (): void => {
    AsyncStorage.removeItem('token');
}
