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
