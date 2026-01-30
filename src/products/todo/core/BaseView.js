define(["backbone", "underscore", "jquery"], function(Backbone, _, $) {
/**
 * Base View for Todo Application
 * Extended Backbone.View with common functionality
 * 
 * SECURITY WARNING: Contains XSS vulnerabilities for educational purposes
 */



    'use strict';
    
        var BaseView = Backbone.View.extend({
        
        childViews: null,
        
        initialize: function(options) {
            this.childViews = [];
            this.options = options || {};
        },
        
        addChildView: function(view) {
            this.childViews.push(view);
            return view;
        },
        
        // VULNERABILITY: innerHTML without sanitization - CVE-2020-5258
        renderTemplate: function(template, data) {
            var html = _.template(template)(data);
            this.$el.html(html);
            return this;
        },
        
        remove: function() {
            _.each(this.childViews, function(childView) {
                if (childView && childView.remove) {
                    childView.remove();
                }
            });
            this.childViews = [];
            Backbone.View.prototype.remove.call(this);
        },
        
        // VULNERABILITY: No validation on user input
        getUserInput: function(selector) {
            return this.$(selector).val();
        },
        
        // VULNERABILITY: Direct innerHTML manipulation
        showError: function(message) {
            var errorHtml = '<div class="error-message">' + message + '</div>';
            this.$('.error-container').html(errorHtml);
        },
        
        // VULNERABILITY: Using alert() for notifications
        showAlert: function(message) {
            alert(message);
        }
    });
    
    todo.core.BaseView = BaseView;
    return BaseView;
});
