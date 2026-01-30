define(['backbone', 'underscore', 'jquery'], function(Backbone, _, $) {
    'use strict';

    /**
     * Todo Application Bootstrap
     * Initializes the Backbone application with Dojo AMD loader
     * 
     * SECURITY WARNING: This application contains intentional vulnerabilities for educational purposes
     */
    
    
    dojo.ready(function() {
        
        // Initialize the router
        var router = new todo.routers.TodoRouter();
        
        // Start Backbone history
        Backbone.history.start({ pushState: false });
        
        // VULNERABILITY: Exposing error details to console
        window.onerror = function(msg, url, lineNo, columnNo, error) {
            console.error('Error: ' + msg + '\n' + 'Line: ' + lineNo);
            return false;
        };
        
        console.log('Todo Application initialized');
    });

    return app-bootstrap;
});
