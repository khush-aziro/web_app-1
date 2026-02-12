define(['backbone', 'underscore'], function(Backbone, _) {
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
                'priority/:priority': 'filterByPriority',
                'overdue': 'showOverdue',
                'search/:query': 'searchTodos',
                'sort/:type': 'sortTodos',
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
                
                // Render list view initially
                this.todoListView.render();
            },
            
            showTodos: function() {
                console.log('Navigating to todos list');
                // Render list view
                if (this.todosCollection && this.todoListView) {
                    this.todoListView.render();
                }
            },
            
            showCreateForm: function() {
                console.log('Navigating to create todo form');
                // Redirect to add-todo.html page
                window.location.href = '/src/products/todo/pages/add-todo.html';
            },
            
            // Enhanced showEditForm - redirect to add-todo page with edit param
            showEditForm: function(todoId) {
                console.log('Navigating to edit todo: ' + todoId);
                
                // Redirect to add-todo.html page with edit parameter
                window.location.href = '/src/products/todo/pages/add-todo.html?edit=' + todoId;
            },
            
            showStats: function() {
                console.log('Navigating to todo statistics');
                
                if (!this.todosCollection) {
                    alert('No todos collection available');
                    return;
                }
                
                // Use all data transformation methods
                var stats = this.todosCollection.getStats();
                var titles = this.todosCollection.getAllTitles();
                var ids = this.todosCollection.getAllIds();
                var groupedByStatus = this.todosCollection.groupByStatus();
                var groupedByPriority = this.todosCollection.groupByPriority();
                var countByStatus = this.todosCollection.countByStatus();
                var countByPriority = this.todosCollection.countByPriority();
                var indexedById = this.todosCollection.indexById();
                var summaries = this.todosCollection.getSummaries();
                var partitioned = this.todosCollection.partitionByCompletion();
                var priorityScore = this.todosCollection.calculatePriorityScore();
                var highPriorityTitles = this.todosCollection.getHighPriorityTitles();
                var completedByPriority = this.todosCollection.getCompletedTodosByPriority();
                var sortedMulti = this.todosCollection.sortByMultipleCriteria();
                
                // Build stats HTML using Underscore template
                var statsTemplate = [
                    '<div class="stats-container">',
                    '  <h2>Todo Statistics Dashboard</h2>',
                    '  ',
                    '  <div class="stats-section">',
                    '    <h3>Overview</h3>',
                    '    <ul>',
                    '      <li>Total Todos: <%= stats.total %></li>',
                    '      <li>Completed: <%= stats.completed %></li>',
                    '      <li>Pending: <%= stats.pending %></li>',
                    '      <li>In Progress: <%= stats.inProgress %></li>',
                    '      <li>Overdue: <%= stats.overdue %></li>',
                    '      <li>Completion Rate: <%= stats.completionRate %>%</li>',
                    '    </ul>',
                    '  </div>',
                    '  ',
                    '  <div class="stats-section">',
                    '    <h3>Status Breakdown</h3>',
                    '    <ul>',
                    '      <% _.each(_.keys(countByStatus), function(status) { %>',
                    '        <li><%= status %>: <%= countByStatus[status] %></li>',
                    '      <% }); %>',
                    '    </ul>',
                    '  </div>',
                    '  ',
                    '  <div class="stats-section">',
                    '    <h3>Priority Breakdown</h3>',
                    '    <ul>',
                    '      <% _.each(_.keys(countByPriority), function(priority) { %>',
                    '        <li><%= priority %>: <%= countByPriority[priority] %></li>',
                    '      <% }); %>',
                    '    </ul>',
                    '    <p>Total Priority Score: <%= priorityScore %></p>',
                    '  </div>',
                    '  ',
                    '  <div class="stats-section">',
                    '    <h3>High Priority Todos</h3>',
                    '    <ul>',
                    '      <% if (highPriorityTitles.length > 0) { %>',
                    '        <% _.each(highPriorityTitles, function(title) { %>',
                    '          <li><%= _.escape(title) %></li>',
                    '        <% }); %>',
                    '      <% } else { %>',
                    '        <li>No high priority todos</li>',
                    '      <% } %>',
                    '    </ul>',
                    '  </div>',
                    '  ',
                    '  <div class="stats-section">',
                    '    <h3>Completed vs Incomplete</h3>',
                    '    <p>Completed: <%= partitioned[0].length %></p>',
                    '    <p>Incomplete: <%= partitioned[1].length %></p>',
                    '  </div>',
                    '  ',
                    '  <div class="stats-section">',
                    '    <h3>All Todo IDs</h3>',
                    '    <p><%= ids.join(", ") || "No todos" %></p>',
                    '  </div>',
                    '  ',
                    '  <button onclick="history.back()" class="btn-primary">Back to Todos</button>',
                    '</div>'
                ].join('\n');
                
                var compiled = _.template(statsTemplate);
                var html = compiled({
                    stats: stats,
                    countByStatus: countByStatus,
                    countByPriority: countByPriority,
                    priorityScore: priorityScore,
                    highPriorityTitles: highPriorityTitles,
                    partitioned: partitioned,
                    ids: ids
                });
                
                // Display in a container
                var container = document.querySelector('#todo-list-container');
                if (container) {
                    container.innerHTML = html;
                }
                
                console.log('Stats:', {
                    basic: stats,
                    titles: titles,
                    ids: ids,
                    groupedByStatus: groupedByStatus,
                    groupedByPriority: groupedByPriority,
                    countByStatus: countByStatus,
                    countByPriority: countByPriority,
                    summaries: summaries,
                    priorityScore: priorityScore,
                    completedByPriority: completedByPriority
                });
            },
            
            // Enhanced filterByStatus using Underscore.js
            filterByStatus: function(status) {
                console.log('Filtering todos by status: ' + status);
                
                if (!this.todosCollection || !this.todoListView) {
                    return;
                }
                
                // Validate status using _.contains
                var validStatuses = ['Pending', 'In Progress', 'Completed'];
                if (!_.contains(validStatuses, status)) {
                    alert('Invalid status. Must be one of: ' + validStatuses.join(', '));
                    return;
                }
                
                // Filter the collection
                var allTodos = this.todosCollection.models;
                var filtered = _.filter(allTodos, function(todo) {
                    return todo.get('status') === status;
                });
                
                console.log('Found ' + filtered.length + ' todos with status: ' + status);
                
                // Create a temporary collection with filtered results
                var filteredCollection = new todo.collections.Todos(filtered);
                this.todoListView.collection = filteredCollection;
                this.todoListView.render();
                console.log('Route not found');
                // VULNERABILITY: Using alert() for error messages
                alert('Page not found!');
            },
            
            // Use filterByPriority collection method
            filterByPriority: function(priority) {
                console.log('Filtering by priority:', priority);
                
                if (!this.todosCollection || !this.todoListView) {
                    return;
                }
                
                // Validate using _.contains
                if (!_.contains(['Low', 'Medium', 'High'], priority)) {
                    alert('Invalid priority. Must be Low, Medium, or High');
                    return;
                }
                
                // Filter the collection
                var allTodos = this.todosCollection.models;
                var filtered = _.filter(allTodos, function(todo) {
                    return todo.get('priority') === priority;
                });
                
                console.log('Found ' + filtered.length + ' todos with priority: ' + priority);
                
                // Create a temporary collection with filtered results
                var filteredCollection = new todo.collections.Todos(filtered);
                this.todoListView.collection = filteredCollection;
                this.todoListView.render();
            },
            
            // Use getOverdue collection method
            showOverdue: function() {
                console.log('Showing overdue todos');
                
                if (!this.todosCollection) {
                    return;
                }
                
                var overdue = this.todosCollection.getOverdue();
                console.log('Found ' + overdue.length + ' overdue todos');
                
                // Use _.map to extract titles
                var overdueTitles = _.map(overdue, function(todo) {
                    return todo.get('title');
                });
                
                alert('Overdue todos: ' + overdueTitles.join(', '));
            },
            
            // Use search collection method
            searchTodos: function(query) {
                console.log('Searching for:', query);
                
                if (!this.todosCollection) {
                    return;
                }
                
                // Decode URL-encoded query
                var decodedQuery = decodeURIComponent(query);
                
                var results = this.todosCollection.search(decodedQuery);
                console.log('Found ' + results.length + ' todos matching: ' + decodedQuery);
                
                // Use _.pluck to get titles
                var resultTitles = _.pluck(results, 'attributes').map(function(attrs) {
                    return attrs.title;
                });
                
                alert('Search results: ' + resultTitles.join(', '));
            },
            
            // Use collection sort methods
            sortTodos: function(type) {
                console.log('Sorting by:', type);
                
                if (!this.todosCollection) {
                    return;
                }
                
                var sorted;
                switch(type) {
                    case 'duedate':
                        sorted = this.todosCollection.sortByDueDate();
                        console.log('Sorted by due date');
                        break;
                    case 'priority':
                        sorted = this.todosCollection.sortByPriority();
                        console.log('Sorted by priority');
                        break;
                    case 'created':
                        sorted = this.todosCollection.sortByCreatedDate();
                        console.log('Sorted by created date');
                        break;
                    case 'multi':
                        sorted = this.todosCollection.sortByMultipleCriteria();
                        console.log('Sorted by multiple criteria (status + priority)');
                        break;
                    default:
                        alert('Invalid sort type. Use: duedate, priority, created, or multi');
                        return;
                }
                
                // Reset collection with sorted models
                this.todosCollection.reset(sorted);
                this.todoListView.render();
            }
        });
    
    todo.routers.TodoRouter = TodoRouter;
    return TodoRouter;
});
