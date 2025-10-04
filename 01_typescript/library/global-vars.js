/**
 * Global Variables and Functions
 * These are attached to global scope and cannot be imported
 * They require ambient declarations to be typed in TypeScript
 */

// Global variables that are attached to window/global
if (typeof window !== 'undefined') {
    // Browser environment
    window.legacyGlobalFunction = function(message) {
        console.log('Legacy function called:', message);
        return "Legacy result: " + message;
    };
    
    window.APP_VERSION = "2.0.0";
    window.IS_DEVELOPMENT = true;
    window.API_ENDPOINTS = {
        users: '/api/users',
        posts: '/api/posts',
        comments: '/api/comments'
    };
    
    // Legacy jQuery-like function
    window.$ = function(selector) {
        return {
            hide: function() { console.log('Hiding:', selector); },
            show: function() { console.log('Showing:', selector); },
            text: function(newText) { 
                if (newText) console.log('Setting text:', selector, newText);
                return 'Sample text for ' + selector;
            }
        };
    };
    
} else if (typeof global !== 'undefined') {
    // Node.js environment
    global.legacyGlobalFunction = function(message) {
        console.log('Legacy function called:', message);
        return "Legacy result: " + message;
    };
    
    global.APP_VERSION = "2.0.0";
    global.IS_DEVELOPMENT = true;
    global.API_ENDPOINTS = {
        users: '/api/users',
        posts: '/api/posts',
        comments: '/api/comments'
    };
    
    // Legacy jQuery-like function
    global.$ = function(selector) {
        return {
            hide: function() { console.log('Hiding:', selector); },
            show: function() { console.log('Showing:', selector); },
            text: function(newText) { 
                if (newText) console.log('Setting text:', selector, newText);
                return 'Sample text for ' + selector;
            }
        };
    };
}

// This function is attached to global scope but not exported
function legacyHelperFunction(data) {
    return data.map(item => ({ ...item, processed: true }));
}

// Make helper function global too
if (typeof window !== 'undefined') {
    window.legacyHelperFunction = legacyHelperFunction;
} else if (typeof global !== 'undefined') {
    global.legacyHelperFunction = legacyHelperFunction;
}
