/** Базовый URL бэкенда. Пусто = демо-режим (мок в памяти + localStorage). */
export const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

export const STORAGE_KEYS = {
  tokens: 'osh_bazaar_tokens',
  mockUsers: 'osh_bazaar_mock_users',
}
