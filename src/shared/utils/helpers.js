// Helper Utilities - Common utility functions
// Reusable across all product modules

var HelperUtils = (function() {
    
    return {
        // Format currency
        formatCurrency: function(amount, currency) {
            currency = currency || 'USD';
            var symbol = currency === 'USD' ? '$' : currency;
            
            if (isNaN(amount)) {
                return symbol + '0.00';
            }
            
            return symbol + parseFloat(amount).toFixed(2);
        },
        
        // Format date to readable string
        formatDate: function(dateString, format) {
            if (!dateString) return '';
            
            var date = new Date(dateString);
            if (isNaN(date.getTime())) return dateString;
            
            format = format || 'MM/DD/YYYY';
            
            var day = date.getDate();
            var month = date.getMonth() + 1;
            var year = date.getFullYear();
            var hours = date.getHours();
            var minutes = date.getMinutes();
            
            // Pad with zeros
            day = day < 10 ? '0' + day : day;
            month = month < 10 ? '0' + month : month;
            hours = hours < 10 ? '0' + hours : hours;
            minutes = minutes < 10 ? '0' + minutes : minutes;
            
            if (format === 'MM/DD/YYYY') {
                return month + '/' + day + '/' + year;
            } else if (format === 'YYYY-MM-DD') {
                return year + '-' + month + '-' + day;
            } else if (format === 'full') {
                return month + '/' + day + '/' + year + ' ' + hours + ':' + minutes;
            }
            
            return dateString;
        },
        
        // Format phone number
        formatPhoneNumber: function(phone) {
            if (!phone) return '';
            
            // Remove all non-digits
            var cleaned = ('' + phone).replace(/\D/g, '');
            
            // Format as (123) 456-7890
            var match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
            if (match) {
                return '(' + match[1] + ') ' + match[2] + '-' + match[3];
            }
            
            return phone;
        },
        
        // Truncate string
        truncate: function(str, maxLength, suffix) {
            if (!str || typeof str !== 'string') return '';
            
            maxLength = maxLength || 50;
            suffix = suffix || '...';
            
            if (str.length <= maxLength) {
                return str;
            }
            
            return str.substring(0, maxLength - suffix.length) + suffix;
        },
        
        // Capitalize first letter
        capitalize: function(str) {
            if (!str || typeof str !== 'string') return '';
            return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
        },
        
        // Title case
        titleCase: function(str) {
            if (!str || typeof str !== 'string') return '';
            
            return str.toLowerCase().split(' ').map(function(word) {
                return word.charAt(0).toUpperCase() + word.slice(1);
            }).join(' ');
        },
        
        // Debounce function
        debounce: function(func, wait) {
            var timeout;
            return function() {
                var context = this;
                var args = arguments;
                clearTimeout(timeout);
                timeout = setTimeout(function() {
                    func.apply(context, args);
                }, wait);
            };
        },
        
        // Generate unique ID
        generateId: function(prefix) {
            prefix = prefix || 'id';
            return prefix + '_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        },
        
        // Deep clone object (simple version)
        deepClone: function(obj) {
            if (obj === null || typeof obj !== 'object') {
                return obj;
            }
            
            return JSON.parse(JSON.stringify(obj));
        },
        
        // Sanitize HTML to prevent XSS (basic version)
        sanitizeHTML: function(str) {
            if (!str || typeof str !== 'string') return '';
            
            var temp = document.createElement('div');
            temp.textContent = str;
            return temp.innerHTML;
        },
        
        // Check if object is empty
        isEmpty: function(obj) {
            if (obj === null || obj === undefined) return true;
            if (typeof obj === 'string') return obj.trim().length === 0;
            if (Array.isArray(obj)) return obj.length === 0;
            if (typeof obj === 'object') return Object.keys(obj).length === 0;
            return false;
        },
        
        // Get query parameter from URL
        getQueryParam: function(param) {
            var urlParams = new URLSearchParams(window.location.search);
            return urlParams.get(param);
        },
        
        // Set query parameter in URL (without reload)
        setQueryParam: function(param, value) {
            var url = new URL(window.location);
            url.searchParams.set(param, value);
            window.history.pushState({}, '', url);
        },
        
        // Show loading spinner
        showLoading: function(elementId, message) {
            var element = document.getElementById(elementId);
            if (!element) return;
            
            message = message || 'Loading...';
            element.innerHTML = '<div class="loading">' + 
                '<div class="spinner"></div>' + 
                '<p>' + message + '</p>' + 
                '</div>';
        },
        
        // Hide loading spinner
        hideLoading: function(elementId) {
            var element = document.getElementById(elementId);
            if (!element) return;
            element.innerHTML = '';
        },
        
        // Show success message
        showSuccess: function(message, containerId) {
            this.showMessage(message, 'success', containerId);
        },
        
        // Show error message
        showError: function(message, containerId) {
            this.showMessage(message, 'error', containerId);
        },
        
        // Show info message
        showInfo: function(message, containerId) {
            this.showMessage(message, 'info', containerId);
        },
        
        // Generic message display
        showMessage: function(message, type, containerId) {
            var container = containerId ? document.getElementById(containerId) : document.body;
            if (!container) return;
            
            type = type || 'info';
            
            var messageDiv = document.createElement('div');
            messageDiv.className = 'message message-' + type;
            messageDiv.innerHTML = '<span>' + message + '</span>' +
                '<button onclick="this.parentElement.remove()" class="close-btn">×</button>';
            
            container.insertBefore(messageDiv, container.firstChild);
            
            // Auto-remove after 5 seconds
            setTimeout(function() {
                if (messageDiv.parentElement) {
                    messageDiv.remove();
                }
            }, 5000);
        },
        
        // Scroll to element
        scrollTo: function(elementId, offset) {
            var element = document.getElementById(elementId);
            if (!element) return;
            
            offset = offset || 0;
            var elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
            var offsetPosition = elementPosition - offset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        },
        
        // Local storage helpers (with error handling)
        storage: {
            set: function(key, value) {
                try {
                    localStorage.setItem(key, JSON.stringify(value));
                    return true;
                } catch(e) {
                    console.error('Storage error:', e);
                    return false;
                }
            },
            
            get: function(key, defaultValue) {
                try {
                    var value = localStorage.getItem(key);
                    return value ? JSON.parse(value) : defaultValue;
                } catch(e) {
                    console.error('Storage error:', e);
                    return defaultValue;
                }
            },
            
            remove: function(key) {
                try {
                    localStorage.removeItem(key);
                    return true;
                } catch(e) {
                    console.error('Storage error:', e);
                    return false;
                }
            },
            
            clear: function() {
                try {
                    localStorage.clear();
                    return true;
                } catch(e) {
                    console.error('Storage error:', e);
                    return false;
                }
            }
        },
        
        // Array utilities
        array: {
            // Remove duplicates
            unique: function(arr) {
                if (!Array.isArray(arr)) return [];
                var seen = {};
                return arr.filter(function(item) {
                    return seen.hasOwnProperty(item) ? false : (seen[item] = true);
                });
            },
            
            // Shuffle array
            shuffle: function(arr) {
                if (!Array.isArray(arr)) return [];
                var array = arr.slice();
                for (var i = array.length - 1; i > 0; i--) {
                    var j = Math.floor(Math.random() * (i + 1));
                    var temp = array[i];
                    array[i] = array[j];
                    array[j] = temp;
                }
                return array;
            },
            
            // Group by property
            groupBy: function(arr, property) {
                if (!Array.isArray(arr)) return {};
                
                return arr.reduce(function(groups, item) {
                    var key = item[property];
                    if (!groups[key]) {
                        groups[key] = [];
                    }
                    groups[key].push(item);
                    return groups;
                }, {});
            }
        }
    };
})();
