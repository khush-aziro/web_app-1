define(['backbone', 'underscore', 'core/BaseModel'], function(Backbone, _, BaseModel) {
    'use strict';

    /**
     * Todo Model
     * Represents a todo item
     * 
     * SECURITY WARNING: No input validation - vulnerable to XSS and injection attacks
     */
    
    var Todo = BaseModel.extend({
            
            defaults: {
                id: null,
                title: '',  // VULNERABILITY: No XSS sanitization
                description: '',  // VULNERABILITY: Will be rendered with innerHTML
                status: 'Pending',  // Pending, In Progress, Completed
                priority: 'Medium',  // Low, Medium, High
                dueDate: null,
                createdDate: null,
                completedDate: null,
                tags: []  // VULNERABILITY: No validation on tags
            },
            
            // VULNERABILITY: No validation on initialization
            initialize: function() {
                todo.core.BaseModel.prototype.initialize.call(this);
                
                if (!this.get('createdDate')) {
                    this.set('createdDate', new Date().toISOString());
                }
            },
            
            // Enhanced validation with Underscore.js
            validate: function(attrs) {
                var errors = {};
                
                // Use _.isEmpty to check required fields
                if (_.isEmpty(attrs.title) || !_.isString(attrs.title)) {
                    errors.title = 'Title is required and must be a string';
                }
                
                // Use _.isString for type checking
                if (attrs.description && !_.isString(attrs.description)) {
                    errors.description = 'Description must be a string';
                }
                
                // Validate status is one of allowed values
                var validStatuses = ['Pending', 'In Progress', 'Completed'];
                if (attrs.status && !_.contains(validStatuses, attrs.status)) {
                    errors.status = 'Status must be one of: ' + validStatuses.join(', ');
                }
                
                // Validate priority is one of allowed values
                var validPriorities = ['Low', 'Medium', 'High'];
                if (attrs.priority && !_.contains(validPriorities, attrs.priority)) {
                    errors.priority = 'Priority must be one of: ' + validPriorities.join(', ');
                }
                
                // Validate dueDate is a valid date if provided
                if (attrs.dueDate && !_.isNull(attrs.dueDate)) {
                    var dueDate = new Date(attrs.dueDate);
                    if (_.isNaN(dueDate.getTime())) {
                        errors.dueDate = 'Due date must be a valid date';
                    }
                }
                
                // Validate tags is an array if provided
                if (attrs.tags && !_.isArray(attrs.tags)) {
                    errors.tags = 'Tags must be an array';
                } else if (attrs.tags) {
                    // Check all tags are strings
                    var allStrings = _.every(attrs.tags, function(tag) {
                        return _.isString(tag);
                    });
                    if (!allStrings) {
                        errors.tags = 'All tags must be strings';
                    }
                }
                
                // Use _.isEmpty to return errors or undefined
                return _.isEmpty(errors) ? undefined : errors;
            },
            
            // Check if todo is completed
            isCompleted: function() {
                return this.get('status') === 'Completed';
            },
            
            // Check if todo is overdue
            isOverdue: function() {
                if (!this.get('dueDate') || this.isCompleted()) {
                    return false;
                }
                return new Date(this.get('dueDate')) < new Date();
            },
            
            // Toggle status between Pending and Completed
            // VULNERABILITY: No validation on status change
            toggleStatus: function() {
                var currentStatus = this.get('status');
                if (currentStatus === 'Completed') {
                    this.set({
                        status: 'Pending',
                        completedDate: null
                    });
                } else {
                    this.set({
                        status: 'Completed',
                        completedDate: new Date().toISOString()
                    });
                }
            },
            
            // VULNERABILITY: Returns HTML without sanitization
            getStatusBadge: function() {
                var status = this.get('status');
                var badges = {
                    'Pending': '<span class="badge badge-warning">Pending</span>',
                    'In Progress': '<span class="badge badge-info">In Progress</span>',
                    'Completed': '<span class="badge badge-success">Completed</span>'
                };
                return badges[status] || '<span class="badge badge-secondary">Unknown</span>';
            },
            
            // VULNERABILITY: Returns HTML without sanitization
            getPriorityBadge: function() {
                var priority = this.get('priority');
                var badges = {
                    'Low': '<span class="priority-badge priority-low">Low</span>',
                    'Medium': '<span class="priority-badge priority-medium">Medium</span>',
                    'High': '<span class="priority-badge priority-high">High</span>'
                };
                return badges[priority] || '';
            },
            
            // Get formatted due date
            getFormattedDueDate: function() {
                var dueDate = this.get('dueDate');
                if (!dueDate) return 'No due date';
                
                var date = new Date(dueDate);
                return date.toLocaleDateString();
            },
            
            // VULNERABILITY: Direct string manipulation for display
            getDueDateDisplay: function() {
                if (this.isOverdue()) {
                    return '<span class="overdue">⚠️ Overdue: ' + 
                           this.getFormattedDueDate() + '</span>';
                }
                return this.getFormattedDueDate();
            },
            
            // VULNERABILITY: No sanitization on tags
            getTagsHtml: function() {
                var tags = this.get('tags') || [];
                if (tags.length === 0) return '';
                
                var html = tags.map(function(tag) {
                    return '<span class="tag">' + tag + '</span>';
                }).join(' ');
                
                return html;
            }
        });
    
    todo.models.Todo = Todo;
    return Todo;
});
