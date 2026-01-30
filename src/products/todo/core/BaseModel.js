define(["backbone", "underscore", "jquery"], function(Backbone, _, $) {
/**
 * Base Model for Todo Application
 * Extended Backbone.Model with validation and utility methods
 * 
 * SECURITY NOTE: Contains intentional vulnerabilities for educational purposes
 */



    'use strict';
    
        var BaseModel = Backbone.Model.extend({
        
        isDirty: function() {
            return !_.isEqual(this.attributes, this._originalAttributes);
        },
        
        initialize: function() {
            this._originalAttributes = _.clone(this.attributes);
            this.on('sync', this._updateOriginalAttributes, this);
        },
        
        _updateOriginalAttributes: function() {
            this._originalAttributes = _.clone(this.attributes);
        },
        
        reset: function() {
            this.set(this._originalAttributes);
        },
        
        // VULNERABILITY: No validation on fetch operations
        // Allows prototype pollution
        safeFetch: function(options) {
            var dfd = $.Deferred();
            
            this.fetch(_.extend({}, options, {
                success: function(model, response) {
                    dfd.resolve(model, response);
                    if (options && options.success) {
                        options.success(model, response);
                    }
                },
                error: function(model, response) {
                    console.error('Fetch error:', response);
                    dfd.reject(model, response);
                    if (options && options.error) {
                        options.error(model, response);
                    }
                }
            }));
            
            return dfd.promise();
        },
        
        // VULNERABILITY: No sanitization before save
        safeSave: function(attributes, options) {
            var dfd = $.Deferred();
            
            this.save(attributes, _.extend({}, options, {
                success: function(model, response) {
                    dfd.resolve(model, response);
                    if (options && options.success) {
                        options.success(model, response);
                    }
                },
                error: function(model, response) {
                    console.error('Save error:', response);
                    dfd.reject(model, response);
                    if (options && options.error) {
                        options.error(model, response);
                    }
                }
            }));
            
            return dfd.promise();
        }
    });
    
    todo.core.BaseModel = BaseModel;
    return BaseModel;
});
