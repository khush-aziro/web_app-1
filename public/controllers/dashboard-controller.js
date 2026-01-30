/**
 * Dashboard Controller Module
 * Handles navigation and analytics for the dashboard page
 * Uses Dojo Toolkit 1.4.0 module pattern
 */

var DashboardController = (function() {
    'use strict';
    
    // Private variables
    var _initialized = false;
    
    // Private methods
    function _showWelcomeMessage() {
        var visits = AnalyticsService.getVisitCount();
        
        if (visits === 1) {
            NotificationComponent.success('Welcome to the Dashboard!');
        } else {
            NotificationComponent.info('Welcome back! Visit #' + visits);
        }
    }
    
    function _logAnalyticsSummary() {
        var visits = AnalyticsService.getVisitCount();
        var summary = AnalyticsService.getSummary();
        
        console.log("=== Analytics Summary ===");
        console.log("Total Visits:", visits);
        console.log("Total Page Views:", summary.totalPageViews);
        console.log("Total Events:", summary.totalEvents);
        console.log("Last Visit:", HelperUtils.formatDate(summary.lastVisit, 'full'));
    }
    
    // Public API
    return {
        /**
         * Initialize the dashboard controller
         */
        init: function() {
            if (_initialized) {
                console.warn("DashboardController already initialized");
                return;
            }
            
            dojo.require("dijit.form.Button");
            
            dojo.addOnLoad(function() {
                console.log("Dashboard loaded with Dojo 1.4.0");
                _logAnalyticsSummary();
                _showWelcomeMessage();
                _initialized = true;
            });
        },
        
        /**
         * Navigate to Personal Todo Manager page
         */
        navigateToTodo: function() {
            AnalyticsService.trackButtonClick('Manage Personal Todos', 'Dashboard');
            NotificationComponent.info('Loading Personal Todos...');
            window.location.href = "/src/products/todo/pages/todo.html";
        },
        
        /**
         * Navigate to Todo List (API) page
         */
        navigateToContents: function() {
            AnalyticsService.trackButtonClick('View Todo List (API)', 'Dashboard');
            NotificationComponent.info('Loading Todo List...');
            window.location.href = "/src/products/todo/pages/contents.html";
        }
    };
})();

// Auto-initialize on load
DashboardController.init();
