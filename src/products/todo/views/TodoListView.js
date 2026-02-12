define(['backbone', 'underscore', 'core/BaseView'], function(Backbone, _, BaseView) {
    'use strict';

    /**
     * Todo List View
     * Displays list of todos with filtering
     * 
     * SECURITY WARNING: Uses innerHTML without sanitization - XSS vulnerable
     */
    
    var TodoListView = BaseView.extend({
            
            el: '#todo-list-container',
            
            events: {
                'click .toggle-status-btn': 'onToggleStatus',
                'click .delete-todo-btn': 'onDeleteTodo',
                'click .edit-todo-btn': 'onEditTodo'
            },
            
            initialize: function(options) {
                BaseView.prototype.initialize.call(this, options);
                this.collection = options.collection;
                this.listenTo(this.collection, 'add remove change reset', this.render);
            },
            
            // Enhanced render with Underscore.js template iteration
            render: function() {
                if (this.collection.isEmpty()) {
                    this.$el.html('<div class="table-container-todo"><div class="empty-state"><p>No todos yet. Create one to get started!</p></div></div>');
                    return this;
                }
                
                // Get quick stats to display
                var quickStats = this.getQuickStats();
                
                // Define template using Underscore template with _.each iteration
                var template = [
                    '<div class="table-container-todo">',
                    '  <div class="list-header">',
                    '    <h2>My Todos (<%= stats.total %> total, <%= stats.completed %> completed)</h2>',
                    '  </div>',
                    '  <div class="table-wrapper">',
                    '    <table class="todo-table">',
                    '      <thead>',
                    '        <tr>',
                    '          <th>ID</th>',
                    '          <th>Title</th>',
                    '          <th>Description</th>',
                    '          <th>Status</th>',
                    '          <th>Priority</th>',
                    '          <th>Due Date</th>',
                    '          <th>Actions</th>',
                    '        </tr>',
                    '      </thead>',
                    '      <tbody>',
                    '        <% _.each(todos, function(todo) { %>',
                    '          <tr class="todo-row" data-id="<%= todo.id %>">',
                    '            <td><%= todo.id %></td>',
                    '            <td class="todo-title"><%= _.escape(todo.title) %></td>',
                    '            <td class="todo-description"><%= _.escape(todo.description) %></td>',
                    '            <td>',
                    '              <% if (todo.status === "Completed") { %>',
                    '                <span class="status-badge status-completed">Completed</span>',
                    '              <% } else if (todo.status === "In Progress") { %>',
                    '                <span class="status-badge status-in-progress">In Progress</span>',
                    '              <% } else { %>',
                    '                <span class="status-badge status-pending">Pending</span>',
                    '              <% } %>',
                    '            </td>',
                    '            <td>',
                    '              <% if (todo.priority === "High") { %>',
                    '                <span class="priority-badge priority-high">High</span>',
                    '              <% } else if (todo.priority === "Medium") { %>',
                    '                <span class="priority-badge priority-medium">Medium</span>',
                    '              <% } else { %>',
                    '                <span class="priority-badge priority-low">Low</span>',
                    '              <% } %>',
                    '            </td>',
                    '            <td><%= todo.dueDate %></td>',
                    '            <td class="action-buttons">',
                    '              <button class="toggle-status-btn btn-toggle">Toggle</button>',
                    '              <button class="delete-todo-btn btn-delete">Delete</button>',
                    '            </td>',
                    '          </tr>',
                    '        <% }); %>',
                    '      </tbody>',
                    '    </table>',
                    '  </div>',
                    '</div>'
                ].join('\n');
                
                // Prepare data for template with _.map transformation
                var templateData = {
                    stats: quickStats.stats,
                    todos: this.collection.map(function(todo) {
                        return {
                            id: todo.get('id'),
                            title: todo.get('title'),
                            description: todo.get('description'),
                            status: todo.get('status'),
                            priority: todo.get('priority'),
                            dueDate: todo.getFormattedDueDate()
                        };
                    })
                };
                
                // Compile and render template with _.template
                var compiled = _.template(template);
                this.$el.html(compiled(templateData));
                
                return this;
            },
            
            // VULNERABILITY: No validation on todo ID
            onToggleStatus: function(e) {
                var todoId = $(e.currentTarget).closest('.todo-row').data('id');
                var todo = this.collection.get(todoId);
                if (todo) {
                    todo.toggleStatus();
                    // Trigger change event to save to localStorage
                    this.collection.trigger('change');
                }
            },
            
            onDeleteTodo: function(e) {
                var todoId = $(e.currentTarget).closest('.todo-row').data('id');
                var todo = this.collection.get(todoId);
                
                if (todo) {
                    // VULNERABILITY: Using confirm() and alert()
                    if (confirm('Are you sure you want to delete this todo?')) {
                        this.collection.remove(todo);
                        alert('Todo deleted!');
                    }
                }
            },
            
            onEditTodo: function(e) {
                var todoId = $(e.currentTarget).closest('.todo-row').data('id');
                Backbone.history.navigate('edit/' + todoId, { trigger: true });
            },
            
            // Additional methods using Underscore.js data transformation
            
            // Get quick stats summary using collection methods
            getQuickStats: function() {
                var stats = this.collection.getStats();
                var countByPriority = this.collection.countByPriority();
                
                return {
                    stats: stats,
                    countByPriority: countByPriority
                };
            },
            
            // Display filtered view by priority
            filterByPriority: function(priority) {
                // Validate using _.contains
                if (!_.contains(['Low', 'Medium', 'High'], priority)) {
                    console.error('Invalid priority');
                    return;
                }
                
                var filtered = this.collection.filterByPriority(priority);
                var filteredCollection = new todo.collections.Todos(filtered);
                
                // Create temporary view with filtered collection
                var filteredView = new todo.views.TodoListView({
                    collection: filteredCollection
                });
                
                filteredView.render();
                console.log('Filtered by priority:', priority, 'Found:', filtered.length);
            },
            
            // Sort and re-render using collection sort methods
            sortByPriority: function() {
                var sorted = this.collection.sortByPriority();
                this.collection.reset(sorted);
                console.log('Sorted by priority');
            },
            
            sortByDueDate: function() {
                var sorted = this.collection.sortByDueDate();
                this.collection.reset(sorted);
                console.log('Sorted by due date');
            },
            
        });
    
    todo.views.TodoListView = TodoListView;
    return TodoListView;
});
