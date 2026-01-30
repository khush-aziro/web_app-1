define(["backbone", "underscore", "jquery"], function(Backbone, _, $) {
/**
 * Base Collection for Todo Application
 * Extended Backbone.Collection with utility methods
 * 
 * SECURITY NOTE: Contains intentional vulnerabilities for educational purposes
 */



    'use strict';
    
        var BaseCollection = Backbone.Collection.extend({
        
        safeFetch: function(options) {
            var dfd = $.Deferred();
            
            this.fetch(_.extend({}, options, {
                success: function(collection, response) {
                    dfd.resolve(collection, response);
                    if (options && options.success) {
                        options.success(collection, response);
                    }
                },
                error: function(collection, response) {
                    console.error('Collection fetch error:', response);
                    dfd.reject(collection, response);
                    if (options && options.error) {
                        options.error(collection, response);
                    }
                }
            }));
            
            return dfd.promise();
        },
        
        findByAttribute: function(attr, value) {
            return this.filter(function(model) {
                return model.get(attr) === value;
            });
        },
        
        // VULNERABILITY: No validation on filter criteria
        // Could allow injection attacks
        filterBy: function(criteria) {
            return this.filter(function(model) {
                // VULNERABILITY: eval could be used here in malicious code
                return _.every(criteria, function(value, key) {
                    return model.get(key) === value;
                });
            });
        },
        
        sortByAttribute: function(attr, order) {
            var sorted = this.sortBy(function(model) {
                return model.get(attr);
            });
            
            if (order === 'desc') {
                sorted = sorted.reverse();
            }
            
            return sorted;
        },
        
        // VULNERABILITY: No protection against prototype pollution
        updateFromJson: function(jsonData) {
            // VULNERABILITY: Should use JSON.parse, but vulnerable to eval in storage
            this.reset(jsonData);
        }
    });
    
    todo.core.BaseCollection = BaseCollection;
    return BaseCollection;
});
