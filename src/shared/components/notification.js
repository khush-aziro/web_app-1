// Notification Component - Display toast notifications
// Reusable notification system for all products

var NotificationComponent = (function() {
    var container = null;
    var notifications = [];
    var maxNotifications = 5;
    
    return {
        // Initialize notification container
        init: function() {
            if (container) return;
            
            container = document.createElement('div');
            container.id = 'notification-container';
            container.className = 'notification-container';
            document.body.appendChild(container);
        },
        
        // Show success notification
        success: function(message, duration) {
            this.show(message, 'success', duration);
        },
        
        // Show error notification
        error: function(message, duration) {
            this.show(message, 'error', duration);
        },
        
        // Show warning notification
        warning: function(message, duration) {
            this.show(message, 'warning', duration);
        },
        
        // Show info notification
        info: function(message, duration) {
            this.show(message, 'info', duration);
        },
        
        // Generic show notification
        show: function(message, type, duration) {
            if (!container) this.init();
            
            type = type || 'info';
            duration = duration || 3000;
            
            // Limit number of notifications
            if (notifications.length >= maxNotifications) {
                this.remove(notifications[0]);
            }
            
            var notification = this.create(message, type);
            notifications.push(notification);
            container.appendChild(notification);
            
            // Trigger animation
            setTimeout(function() {
                notification.className += ' show';
            }, 10);
            
            // Auto-remove
            if (duration > 0) {
                setTimeout(function() {
                    this.remove(notification);
                }.bind(this), duration);
            }
            
            return notification;
        },
        
        // Create notification element
        create: function(message, type) {
            var notification = document.createElement('div');
            notification.className = 'notification notification-' + type;
            
            var icon = this.getIcon(type);
            
            notification.innerHTML = 
                '<div class="notification-icon">' + icon + '</div>' +
                '<div class="notification-message">' + message + '</div>' +
                '<button class="notification-close" onclick="NotificationComponent.remove(this.parentElement)">×</button>';
            
            return notification;
        },
        
        // Get icon for notification type
        getIcon: function(type) {
            var icons = {
                success: '✓',
                error: '✗',
                warning: '⚠',
                info: 'ℹ'
            };
            return icons[type] || icons.info;
        },
        
        // Remove notification
        remove: function(notification) {
            if (!notification || !notification.parentElement) return;
            
            notification.className = notification.className.replace(' show', '');
            
            setTimeout(function() {
                if (notification.parentElement) {
                    notification.parentElement.removeChild(notification);
                }
                
                var index = notifications.indexOf(notification);
                if (index > -1) {
                    notifications.splice(index, 1);
                }
            }, 300);
        },
        
        // Remove all notifications
        clear: function() {
            notifications.slice().forEach(function(notification) {
                this.remove(notification);
            }.bind(this));
        }
    };
})();

// Auto-initialize on page load
if (typeof dojo !== 'undefined') {
    dojo.ready(function() {
        NotificationComponent.init();
    });
}
