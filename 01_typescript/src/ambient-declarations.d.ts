/**
 * Ambient Declarations for Global Variables and Functions
 * These describe global variables that cannot be imported
 * and require ambient declarations for TypeScript type checking
 */

// ==========================================
// AMBIENT DECLARATIONS (declare keyword)
// ==========================================

// 1. Ambient global variables
declare const APP_VERSION: string;
declare const IS_DEVELOPMENT: boolean;
declare const API_ENDPOINTS: {
    users: string;
    posts: string;
    comments: string;
};
declare const GLOBAL_CONFIG: {
    apiUrl: string;
    version: string;
    debug: boolean;
};

// 2. Ambient global functions
declare function legacyGlobalFunction(message: string): string;
declare function legacyHelperFunction<T>(data: T[]): (T & { processed: boolean })[];

// 3. Ambient jQuery-like object
declare const $: {
    (selector: string): {
        hide(): void;
        show(): void;
        text(): string;
        text(newText: string): void;
    };
};

// 4. Ambient interface for external library config
interface ExternalConfig {
    timeout: number;
    retries: number;
}

// 5. Ambient interface for global objects
interface GlobalWindow {
    legacyGlobalFunction: typeof legacyGlobalFunction;
    legacyHelperFunction: typeof legacyHelperFunction;
    APP_VERSION: typeof APP_VERSION;
    IS_DEVELOPMENT: typeof IS_DEVELOPMENT;
    API_ENDPOINTS: typeof API_ENDPOINTS;
    $: typeof $;
}
// 5. Ambient module declaration for external library
declare module '../library/external-library' {
    export interface ExternalConfig {
        timeout: number;
        retries: number;
    }
    
    export class ExternalLibrary {
        constructor(config?: ExternalConfig);
        initialize(config: ExternalConfig): void;
        processData(data: any[]): Promise<any[]>;
        getConfig(): ExternalConfig;
        isReady(): boolean;
    }
    
    export function externalLibraryFunction(param: string): Promise<number>;
    export const GLOBAL_CONFIG: {
        apiUrl: string;
        version: string;
        debug: boolean;
    };
    export const MyGlobalLibrary: {
        getUser(id: number): { id: number; name: string; email: string };
        createUser(userData: Omit<{ id: number; name: string; email: string }, 'id'>): { id: number; name: string; email: string };
        getAllUsers(): { id: number; name: string; email: string }[];
    };
}

