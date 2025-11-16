import { createDefaultPreset } from 'ts-jest'

const tsJestTransformCfg = createDefaultPreset().transform

/** @type {import("jest").Config} **/
export const testEnvironment = 'jsdom'
export const transform = {
    ...tsJestTransformCfg,
}
export const setupFilesAfterEnv = ['<rootDir>/jest.setup.js']
export const testEnvironmentOptions = {
    customExportConditions: [''],
}
export const moduleNameMapper = {
    '^@/(.*)$': '<rootDir>/src/$1',
}
