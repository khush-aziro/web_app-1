// Validation Service - Common form validation utilities
// Reusable across all product modules

var ValidationService = (function() {
    
    return {
        // Validate email format
        isValidEmail: function(email) {
            if (!email || typeof email !== 'string') {
                return false;
            }
            
            // Basic email pattern
            var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailPattern.test(email.trim());
        },
        
        // Validate phone number (US format)
        isValidPhone: function(phone) {
            if (!phone || typeof phone !== 'string') {
                return false;
            }
            
            // Accepts formats: (123) 456-7890, 123-456-7890, 1234567890
            var phonePattern = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
            return phonePattern.test(phone.replace(/\s/g, ''));
        },
        
        // Validate required field
        isRequired: function(value) {
            if (value === null || value === undefined) {
                return false;
            }
            
            if (typeof value === 'string') {
                return value.trim().length > 0;
            }
            
            return true;
        },
        
        // Validate minimum length
        minLength: function(value, min) {
            if (!value || typeof value !== 'string') {
                return false;
            }
            return value.trim().length >= min;
        },
        
        // Validate maximum length
        maxLength: function(value, max) {
            if (!value || typeof value !== 'string') {
                return false;
            }
            return value.trim().length <= max;
        },
        
        // Validate numeric value
        isNumeric: function(value) {
            if (value === null || value === undefined || value === '') {
                return false;
            }
            return !isNaN(parseFloat(value)) && isFinite(value);
        },
        
        // Validate positive number
        isPositive: function(value) {
            return this.isNumeric(value) && parseFloat(value) > 0;
        },
        
        // Validate integer
        isInteger: function(value) {
            return this.isNumeric(value) && parseInt(value) == parseFloat(value);
        },
        
        // Validate range
        inRange: function(value, min, max) {
            if (!this.isNumeric(value)) {
                return false;
            }
            var num = parseFloat(value);
            return num >= min && num <= max;
        },
        
        // Validate date format (YYYY-MM-DD)
        isValidDate: function(dateString) {
            if (!dateString || typeof dateString !== 'string') {
                return false;
            }
            
            var datePattern = /^\d{4}-\d{2}-\d{2}$/;
            if (!datePattern.test(dateString)) {
                return false;
            }
            
            var date = new Date(dateString);
            return date instanceof Date && !isNaN(date);
        },
        
        // Validate future date
        isFutureDate: function(dateString) {
            if (!this.isValidDate(dateString)) {
                return false;
            }
            
            var inputDate = new Date(dateString);
            var today = new Date();
            today.setHours(0, 0, 0, 0);
            
            return inputDate >= today;
        },
        
        // Validate credit card (Luhn algorithm)
        isValidCreditCard: function(cardNumber) {
            if (!cardNumber || typeof cardNumber !== 'string') {
                return false;
            }
            
            // Remove spaces and dashes
            var cleaned = cardNumber.replace(/[\s-]/g, '');
            
            // Check if only digits
            if (!/^\d+$/.test(cleaned)) {
                return false;
            }
            
            // Check length (13-19 digits)
            if (cleaned.length < 13 || cleaned.length > 19) {
                return false;
            }
            
            // Luhn algorithm
            var sum = 0;
            var isEven = false;
            
            for (var i = cleaned.length - 1; i >= 0; i--) {
                var digit = parseInt(cleaned.charAt(i), 10);
                
                if (isEven) {
                    digit *= 2;
                    if (digit > 9) {
                        digit -= 9;
                    }
                }
                
                sum += digit;
                isEven = !isEven;
            }
            
            return (sum % 10) === 0;
        },
        
        // Validate ZIP code (US format)
        isValidZipCode: function(zip) {
            if (!zip || typeof zip !== 'string') {
                return false;
            }
            
            // Accepts: 12345 or 12345-6789
            var zipPattern = /^\d{5}(-\d{4})?$/;
            return zipPattern.test(zip.trim());
        },
        
        // Sanitize HTML to prevent XSS (basic)
        sanitizeHTML: function(html) {
            if (!html || typeof html !== 'string') {
                return '';
            }
            
            var element = document.createElement('div');
            element.textContent = html;
            return element.innerHTML;
        },
        
        // Validate URL
        isValidURL: function(url) {
            if (!url || typeof url !== 'string') {
                return false;
            }
            
            try {
                new URL(url);
                return true;
            } catch(e) {
                return false;
            }
        },
        
        // Validate form with rules object
        validateForm: function(formData, rules) {
            var errors = {};
            
            for (var field in rules) {
                var value = formData[field];
                var fieldRules = rules[field];
                
                // Check required
                if (fieldRules.required && !this.isRequired(value)) {
                    errors[field] = fieldRules.requiredMessage || field + ' is required';
                    continue;
                }
                
                // Skip other validations if field is empty and not required
                if (!value && !fieldRules.required) {
                    continue;
                }
                
                // Check email
                if (fieldRules.email && !this.isValidEmail(value)) {
                    errors[field] = fieldRules.emailMessage || 'Invalid email format';
                }
                
                // Check phone
                if (fieldRules.phone && !this.isValidPhone(value)) {
                    errors[field] = fieldRules.phoneMessage || 'Invalid phone number';
                }
                
                // Check minLength
                if (fieldRules.minLength && !this.minLength(value, fieldRules.minLength)) {
                    errors[field] = fieldRules.minLengthMessage || 
                        field + ' must be at least ' + fieldRules.minLength + ' characters';
                }
                
                // Check maxLength
                if (fieldRules.maxLength && !this.maxLength(value, fieldRules.maxLength)) {
                    errors[field] = fieldRules.maxLengthMessage || 
                        field + ' must be at most ' + fieldRules.maxLength + ' characters';
                }
                
                // Check numeric
                if (fieldRules.numeric && !this.isNumeric(value)) {
                    errors[field] = fieldRules.numericMessage || field + ' must be a number';
                }
            }
            
            return {
                isValid: Object.keys(errors).length === 0,
                errors: errors
            };
        },
        
        // Display validation errors
        displayErrors: function(errors, containerSelector) {
            var container = document.querySelector(containerSelector);
            if (!container) return;
            
            container.innerHTML = '';
            
            if (Object.keys(errors).length === 0) return;
            
            var errorHtml = '<div class="validation-errors">';
            errorHtml += '<h4>Please fix the following errors:</h4>';
            errorHtml += '<ul>';
            
            for (var field in errors) {
                errorHtml += '<li>' + this.sanitizeHTML(errors[field]) + '</li>';
            }
            
            errorHtml += '</ul></div>';
            
            container.innerHTML = errorHtml;
        }
    };
})();
