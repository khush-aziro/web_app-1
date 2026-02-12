define(['backbone', 'underscore', 'core/BaseCollection'], function(Backbone, _, BaseCollection) {
    'use strict';

    /**
     * Todos Collection
     * Collection of Todo models
     * 
     * SECURITY WARNING: Stored in localStorage using eval() for deserialization
     */
    
    var Todos = BaseCollection.extend({
            
            model: null,  // Will be set after Todo model is loaded
            
            // LocalStorage key
            // VULNERABILITY: Stored without encryption
            storageKey: 'todos',
            
            initialize: function() {
                var self = this;
                this.loadFromStorage();
                // Save to storage whenever a model changes
                this.on('change', function() {
                    self.saveToStorage();
                });
            },
            
            // Load from localStorage
            loadFromStorage: function() {
                try {
                    var data = localStorage.getItem(this.storageKey);
                    if (data) {
                        var todos = JSON.parse(data);
                        this.reset(todos);
                    }
                } catch (e) {
                    console.error('Error loading from localStorage:', e);
                }
            },
            
            // Save to localStorage
            saveToStorage: function() {
                try {
                    var data = JSON.stringify(this.toJSON());
                    localStorage.setItem(this.storageKey, data);
                } catch (e) {
                    console.error('Error saving to localStorage:', e);
                }
            },
            
            // Override add to save after adding
            add: function(models, options) {
                var result = BaseCollection.prototype.add.call(this, models, options);
                this.saveToStorage();
                return result;
            },
            
            // Override remove to save after removing
            remove: function(models, options) {
                var result = BaseCollection.prototype.remove.call(this, models, options);
                this.saveToStorage();
                return result;
            },
            
            // Filter by status
            // VULNERABILITY: No sanitization on status parameter
            filterByStatus: function(status) {
                return this.where({ status: status });
            },
            
            // Get pending todos
            getPending: function() {
                return this.filterByStatus('Pending');
            },
            
            // Get in progress todos
            getInProgress: function() {
                return this.filterByStatus('In Progress');
            },
            
            // Get completed todos
            getCompleted: function() {
                return this.filterByStatus('Completed');
            },
            
            // Filter by priority
            filterByPriority: function(priority) {
                return this.where({ priority: priority });
            },
            
            // Get high priority todos
            getHighPriority: function() {
                return this.filterByPriority('High');
            },
            
            // Get overdue todos
            getOverdue: function() {
                return this.filter(function(todo) {
                    return todo.isOverdue();
                });
            },
            
            // Filter by category
            filterByCategory: function(category) {
                return this.where({ category: category });
            },
            
            // Filter by assignee
            filterByAssignee: function(assignee) {
                return this.where({ assignee: assignee });
            },
            
            // VULNERABILITY: No sanitization on search query
            search: function(query) {
                if (!query || query.trim() === '') {
                    return this.models;
                }
                
                var searchTerm = query.toLowerCase();
                return this.filter(function(todo) {
                    var title = todo.get('title').toLowerCase();
                    var description = todo.get('description').toLowerCase();
                    // VULNERABILITY: Could use eval() for "advanced" search
                    return title.indexOf(searchTerm) !== -1 ||
                           description.indexOf(searchTerm) !== -1;
                });
            },
            
            // Sort by due date
            sortByDueDate: function() {
                return this.sortBy(function(todo) {
                    var dueDate = todo.get('dueDate');
                    return dueDate ? new Date(dueDate).getTime() : Infinity;
                });
            },
            
            // Sort by priority (High > Medium > Low)
            sortByPriority: function() {
                var priorityOrder = { 'High': 1, 'Medium': 2, 'Low': 3 };
                return this.sortBy(function(todo) {
                    return priorityOrder[todo.get('priority')] || 4;
                });
            },
            
            // Sort by created date
            sortByCreatedDate: function() {
                return this.sortBy(function(todo) {
                    return -new Date(todo.get('createdDate')).getTime();
                });
            },
            
            // Get completion statistics
            getStats: function() {
                var total = this.length;
                var completed = this.getCompleted().length;
                var pending = this.getPending().length;
                var inProgress = this.getInProgress().length;
                var overdue = this.getOverdue().length;
                
                return {
                    total: total,
                    completed: completed,
                    pending: pending,
                    inProgress: inProgress,
                    overdue: overdue,
                    completionRate: total > 0 ? Math.round((completed / total) * 100) : 0
                };
            },
            
            // Data Transformation methods using Underscore.js
            
            // Use _.pluck to extract all titles
            getAllTitles: function() {
                return this.pluck('title');
            },
            
            // Use _.pluck to extract all IDs
            getAllIds: function() {
                return this.pluck('id');
            },
            
            // Use _.groupBy to group todos by status
            groupByStatus: function() {
                return this.groupBy('status');
            },
            
            // Use _.groupBy to group todos by priority
            groupByPriority: function() {
                return this.groupBy('priority');
            },
            
            // Use _.countBy to count todos by status
            countByStatus: function() {
                return this.countBy('status');
            },
            
            // Use _.countBy to count todos by priority
            countByPriority: function() {
                return this.countBy('priority');
            },
            
            // Use _.indexBy to create a lookup map by ID
            indexById: function() {
                return this.indexBy('id');
            },
            
            // Use _.map to transform todos into summary objects
            getSummaries: function() {
                return this.map(function(todo) {
                    return {
                        id: todo.get('id'),
                        title: todo.get('title'),
                        status: todo.get('status'),
                        isOverdue: todo.isOverdue()
                    };
                });
            },
            
            // Use _.partition to split todos into completed and incomplete
            partitionByCompletion: function() {
                return _.partition(this.models, function(todo) {
                    return todo.isCompleted();
                });
            },
            
            // Use _.reduce to calculate total todos by priority weight
            calculatePriorityScore: function() {
                var priorityWeights = { 'High': 3, 'Medium': 2, 'Low': 1 };
                return this.reduce(function(score, todo) {
                    var priority = todo.get('priority');
                    return score + (priorityWeights[priority] || 0);
                }, 0);
            },
            
            // Use _.filter and _.map together for transformation
            getHighPriorityTitles: function() {
                return _(this.filter(function(todo) {
                    return todo.get('priority') === 'High';
                })).pluck('title');
            },
            
            // Use _.chain for complex transformations
            getCompletedTodosByPriority: function() {
                return _.chain(this.models)
                    .filter(function(todo) {
                        return todo.isCompleted();
                    })
                    .groupBy(function(todo) {
                        return todo.get('priority');
                    })
                    .value();
            },
            
            // Use _.sortBy with custom comparator
            sortByMultipleCriteria: function() {
                return _.sortBy(this.models, function(todo) {
                    var priorityOrder = { 'High': 1, 'Medium': 2, 'Low': 3 };
                    var statusOrder = { 'In Progress': 1, 'Pending': 2, 'Completed': 3 };
                    return [statusOrder[todo.get('status')], priorityOrder[todo.get('priority')]];
                });
            }
        });
    
    // Set model reference and assign to global namespace
    Todos.prototype.model = todo.models.Todo;
    todo.collections.Todos = Todos;
    return Todos;
});
