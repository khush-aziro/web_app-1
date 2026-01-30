define(['backbone', 'underscore', 'jquery'], function(Backbone, _, $) {
    'use strict';

    /**
     * Dojo AMD Configuration for Todo Application
     * Configures module paths and external dependencies (Backbone, Underscore, jQuery)
     * 
     * SECURITY NOTE: This is an educational project demonstrating security vulnerabilities.
     * Do NOT use this configuration in production.
     */
    
    var dojoConfig = {
        async: true,
        parseOnLoad: false,
        baseUrl: '/src/products/todo/',
        
        packages: [
            { name: 'dojo', location: 'https://ajax.googleapis.com/ajax/libs/dojo/1.4.0/dojo' },
            { name: 'dijit', location: 'https://ajax.googleapis.com/ajax/libs/dojo/1.4.0/dijit' },
            { name: 'dojox', location: 'https://ajax.googleapis.com/ajax/libs/dojo/1.4.0/dojox' }
        ],
        
        paths: {
            // External dependencies loaded via CDN (VULNERABILITY: No SRI)
            'backbone': 'https://cdnjs.cloudflare.com/ajax/libs/backbone.js/1.4.1/backbone-min',
            'underscore': 'https://cdnjs.cloudflare.com/ajax/libs/underscore.js/1.13.6/underscore-min',
            'jquery': 'https://cdnjs.cloudflare.com/ajax/libs/jquery/3.6.0/jquery.min',
            
            // Application module paths
            'models': './models',
            'collections': './collections',
            'views': './views',
            'services': './services',
            'controllers': './controllers',
            'routers': './routers',
            'core': './core'
        },
        
        deps: ['dojo/parser'],
        
        // WARNING: No SRI (Subresource Integrity) checks - CVE-2021-23343
        waitSeconds: 15
    };

    return dojoConfig;
});
