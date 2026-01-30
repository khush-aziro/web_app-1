// Analytics Service - Track user interactions and page views
// WARNING: Stores data in localStorage (intentional vulnerability for demo)

var AnalyticsService = (function() {
    var analyticsKey = "app_analytics";
    
    return {
        // Initialize analytics on page load
        init: function() {
            this.trackPageView();
            this.updateVisitCount();
        },
        
        // Track page view
        trackPageView: function() {
            var analytics = this.getAnalytics();
            var currentPage = window.location.pathname;
            var timestamp = new Date().toISOString();
            
            analytics.pageViews.push({
                page: currentPage,
                timestamp: timestamp,
                userAgent: navigator.userAgent
            });
            
            this.saveAnalytics(analytics);
        },
        
        // Track custom event
        trackEvent: function(category, action, label, value) {
            var analytics = this.getAnalytics();
            
            analytics.events.push({
                category: category,
                action: action,
                label: label || '',
                value: value || 0,
                timestamp: new Date().toISOString()
            });
            
            this.saveAnalytics(analytics);
        },
        
        // Track button clicks
        trackButtonClick: function(buttonName, productModule) {
            this.trackEvent('Button', 'Click', buttonName, 1);
            console.log('[Analytics] Button clicked:', buttonName, 'in', productModule);
        },
        
        // Track user actions (more generic than button clicks)
        trackUserAction: function(action, category, label, value) {
            this.trackEvent(category || 'User Action', action, label, value);
            console.log('[Analytics] User action:', action, 'in', category, '-', label);
        },
        
        // Track form submissions
        trackFormSubmission: function(formName, success) {
            this.trackEvent('Form', success ? 'Submit Success' : 'Submit Failed', formName, 1);
        },
        
        // Update visit counter
        updateVisitCount: function() {
            var analytics = this.getAnalytics();
            analytics.totalVisits += 1;
            analytics.lastVisit = new Date().toISOString();
            this.saveAnalytics(analytics);
        },
        
        // Get total visit count
        getVisitCount: function() {
            return this.getAnalytics().totalVisits;
        },
        
        // Get page view count for specific page
        getPageViewCount: function(pagePath) {
            var analytics = this.getAnalytics();
            return analytics.pageViews.filter(function(pv) {
                return pv.page === pagePath;
            }).length;
        },
        
        // Get all analytics data
        getAnalytics: function() {
            var data = localStorage.getItem(analyticsKey);
            if (data) {
                // VULNERABILITY: Using eval for deserialization
                try {
                    return eval("(" + data + ")");
                } catch(e) {
                    return this.createEmptyAnalytics();
                }
            }
            return this.createEmptyAnalytics();
        },
        
        // Save analytics data
        saveAnalytics: function(analytics) {
            localStorage.setItem(analyticsKey, JSON.stringify(analytics));
        },
        
        // Create empty analytics object
        createEmptyAnalytics: function() {
            return {
                totalVisits: 0,
                lastVisit: null,
                pageViews: [],
                events: []
            };
        },
        
        // Get analytics summary
        getSummary: function() {
            var analytics = this.getAnalytics();
            var uniquePages = {};
            
            analytics.pageViews.forEach(function(pv) {
                uniquePages[pv.page] = (uniquePages[pv.page] || 0) + 1;
            });
            
            return {
                totalVisits: analytics.totalVisits,
                totalPageViews: analytics.pageViews.length,
                totalEvents: analytics.events.length,
                uniquePages: Object.keys(uniquePages).length,
                mostVisitedPage: this.getMostVisitedPage(uniquePages),
                lastVisit: analytics.lastVisit
            };
        },
        
        // Get most visited page
        getMostVisitedPage: function(pages) {
            var maxVisits = 0;
            var topPage = null;
            
            for (var page in pages) {
                if (pages[page] > maxVisits) {
                    maxVisits = pages[page];
                    topPage = page;
                }
            }
            
            return { page: topPage, visits: maxVisits };
        },
        
        // Clear all analytics data
        clearAnalytics: function() {
            localStorage.removeItem(analyticsKey);
            console.log('[Analytics] Data cleared');
        }
    };
})();

// Auto-initialize on page load
if (typeof dojo !== 'undefined') {
    dojo.ready(function() {
        AnalyticsService.init();
    });
}
