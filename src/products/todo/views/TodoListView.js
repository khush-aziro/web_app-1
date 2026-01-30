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
            
            // VULNERABILITY: Using innerHTML with unsanitized data - CVE-2020-5258
            render: function() {
                if (this.collection.isEmpty()) {
                    this.$el.html('<div class="table-container-todo"><div class="empty-state"><p>No todos yet. Create one to get started!</p></div></div>');
                    return this;
                }
                
                var html = '<div class="table-container-todo">';
                html += '<h2>My Todos</h2>';
                html += '<div class="table-wrapper">';
                html += '<table class="todo-table">';
                html += '<thead>';
                html += '  <tr>';
                html += '    <th>ID</th>';
                html += '    <th>Title</th>';
                html += '    <th>Description</th>';
                html += '    <th>Status</th>';
                html += '    <th>Priority</th>';
                html += '    <th>Due Date</th>';
                html += '    <th>Actions</th>';
                html += '  </tr>';
                html += '</thead>';
                html += '<tbody>';
                
                this.collection.each(function(todo) {
                    // VULNERABILITY: Direct string concatenation with user data
                    html += '<tr class="todo-row" data-id="' + todo.get('id') + '">';
                    html += '  <td>' + todo.get('id') + '</td>';
                    html += '  <td class="todo-title">' + todo.get('title') + '</td>';  // XSS vulnerability
                    html += '  <td class="todo-description">' + todo.get('description') + '</td>';  // XSS vulnerability
                    html += '  <td>' + todo.getStatusBadge() + '</td>';  // Returns HTML - XSS
                    html += '  <td>' + todo.getPriorityBadge() + '</td>';  // Returns HTML - XSS
                    html += '  <td>' + todo.getDueDateDisplay() + '</td>';  // Returns HTML - XSS
                    html += '  <td class="action-buttons">';
                    html += '    <button class="toggle-status-btn btn-toggle">Toggle</button>';
                    html += '    <button class="delete-todo-btn btn-delete">Delete</button>';
                    html += '  </td>';
                    html += '</tr>';
                });
                
                html += '</tbody>';
                html += '</table>';
                html += '</div>'; // close table-wrapper
                html += '</div>'; // close table-container-todo
                
                // VULNERABILITY: innerHTML injection - DOM-based XSS
                this.$el.html(html);
                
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
            }
        });
    
    todo.views.TodoListView = TodoListView;
    return TodoListView;
});
