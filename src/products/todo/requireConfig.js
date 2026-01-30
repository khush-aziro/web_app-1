define(['backbone', 'underscore', 'jquery'], function(Backbone, _, $) {
    'use strict';

    /**
     * RequireJS Configuration for Todo Application
     */
    requirejs.config({
        baseUrl: '/src/products/todo',
        paths: {
            'backbone': 'https://cdnjs.cloudflare.com/ajax/libs/backbone.js/1.4.1/backbone-min',
            'underscore': 'https://cdnjs.cloudflare.com/ajax/libs/underscore.js/1.13.6/underscore-min',
            'jquery': 'https://cdnjs.cloudflare.com/ajax/libs/jquery/3.6.0/jquery.min'
        },
        shim: {
            'backbone': { deps: ['underscore', 'jquery'], exports: 'Backbone' },
            'underscore': { exports: '_' }
        }
    });

    return requireConfig;
});
