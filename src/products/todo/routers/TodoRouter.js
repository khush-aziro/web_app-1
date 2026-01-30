define(['backbone'], function(Backbone) {
    'use strict';

    /**
     * Todo Router
     * Handles routing for the todo application
     * 
     * SECURITY WARNING: No authentication or authorization checks
     */
    
    var TodoRouter = Backbone.Router.extend({
            
            routes: {
                '': 'showTodos',
                'todos': 'showTodos',
                'create': 'showCreateForm',
                'edit/:todoId': 'showEditForm',
                'stats': 'showStats',
                'filter/:status': 'filterByStatus',
                '*notFound': 'notFound'
            },
            
            // VULNERABILITY: No authentication check
            initialize: function() {
                console.log('Todo Router initialized');
                
                // Initialize todos collection
                this.todosCollection = new todo.collections.Todos();
                
                // Initialize todo list view
                this.todoListView = new todo.views.TodoListView({
                    collection: this.todosCollection
                });
                
                // Initialize todo form view (with new model)
                this.todoFormView = new todo.views.TodoFormView({
                    collection: this.todosCollection,
                    model: new todo.models.Todo()
                });
                
                // Render both views initially
                this.todoFormView.render();
                this.todoListView.render();
            },
            
            showTodos: function() {
                console.log('Navigating to todos list');
                // Render both form and list views
                if (this.todosCollection && this.todoListView && this.todoFormView) {
                    // Reset form to new todo
                    this.todoFormView.model = new todo.models.Todo();
                    this.todoFormView.render();
                    this.todoListView.render();
                }
            },
            
            showCreateForm: function() {
                console.log('Navigating to create todo form');
                // Render form using TodoFormView
                if (this.todoFormView) {
                    this.todoFormView.render();
                }
            },
            
            // VULNERABILITY: No sanitization on todoId
            showEditForm: function(todoId) {
                console.log('Navigating to edit todo: ' + todoId);
                // Could be exploited with XSS payload in URL
            },
            
            showStats: function() {
                console.log('Navigating to todo statistics');
            },
            
            // VULNERABILITY: No sanitization on status parameter
            filterByStatus: function(status) {
                console.log('Filtering todos by status: ' + status);
            },
            
            notFound: function() {
                console.log('Route not found');
                // VULNERABILITY: Using alert() for error messages
                alert('Page not found!');
            }
        });
    
    todo.routers.TodoRouter = TodoRouter;
    return TodoRouter;
});
