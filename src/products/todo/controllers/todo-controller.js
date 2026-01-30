/**
 * Todo Manager Controller Module
 * Handles todo list operations (add, delete, toggle, import/export)
 * Uses Dojo Toolkit 1.4.0 module pattern
 */

var TodoController = (function() {
    'use strict';
    
    // Private variables
    var _todos = [];
    var _todoIdCounter = 1;
    var _initialized = false;
    
    // Private methods
    function _getPriorityClass(priority) {
        return 'priority-' + priority.toLowerCase();
    }
    
    function _getStatusClass(status) {
        return status === "Completed" ? "complete" : "pending";
    }
    
    function _clearForm() {
        var titleInput = dojo.byId("todoTitle");
        var descInput = dojo.byId("todoDescription");
        var priorityInput = dojo.byId("todoPriority");
        
        if (titleInput) titleInput.value = "";
        if (descInput) descInput.value = "";
        if (priorityInput) priorityInput.value = "Medium";
    }
    
    function _renderEmptyState() {
        var tbody = dojo.byId("todo-list-container");
        if (tbody) {
            tbody.innerHTML = '<tr><td colspan="6" class="empty-message">No todos yet. Add one to get started!</td></tr>';
        }
    }
    
    // Public API
    return {
        /**
         * Initialize the todo controller
         */
        init: function() {
            if (_initialized) {
                console.warn("TodoController already initialized");
                return;
            }
            
            dojo.require("dijit.form.Button");
            dojo.require("dijit.form.TextBox");
            dojo.require("dijit.form.ValidationTextBox");
            dojo.require("dijit.form.Textarea");
            dojo.require("dijit.form.FilteringSelect");
            
            dojo.addOnLoad(function() {
                console.log("Todo Manager loaded with Dojo 1.04");
                TodoController.renderTodoTable();
                _initialized = true;
            });
        },
        
        /**
         * Navigate back to dashboard
         */
        goBack: function() {
            window.location.href = "/public/dashboard.html";
        },
        
        /**
         * Add a new todo item
         */
        addTodo: function() {
            // Get form values using Dojo
            var titleInput = dojo.byId("todoTitle");
            var descInput = dojo.byId("todoDescription");
            var priorityInput = dojo.byId("todoPriority");
            
            if (!titleInput || !descInput || !priorityInput) {
                console.error("Form inputs not found");
                return;
            }
            
            var title = titleInput.value;
            var description = descInput.value;
            var priority = priorityInput.value;
            
            // Basic validation
            if (!title || title.trim() === "") {
                alert("Please enter a todo title");
                return;
            }
            
            // Create todo object
            var todo = {
                id: _todoIdCounter++,
                title: title,
                description: description || "No description",
                priority: priority || "Medium",
                status: "Pending",
                createdAt: new Date().toLocaleString()
            };
            
            // Add to array
            _todos.push(todo);
            
            // Update table
            TodoController.renderTodoTable();
            
            // Clear form
            _clearForm();
            
            console.log("Todo added:", todo);
        },
        
        /**
         * Delete a todo by ID
         * @param {number} id - Todo ID to delete
         */
        deleteTodo: function(id) {
            // Find and remove todo
            for (var i = 0; i < _todos.length; i++) {
                if (_todos[i].id === id) {
                    _todos.splice(i, 1);
                    break;
                }
            }
            TodoController.renderTodoTable();
        },
        
        /**
         * Toggle todo status between Pending and Completed
         * @param {number} id - Todo ID to toggle
         */
        toggleStatus: function(id) {
            // Find and toggle status
            for (var i = 0; i < _todos.length; i++) {
                if (_todos[i].id === id) {
                    _todos[i].status = _todos[i].status === "Pending" ? "Completed" : "Pending";
                    break;
                }
            }
            TodoController.renderTodoTable();
        },
        
        /**
         * Render the todo table
         */
        renderTodoTable: function() {
            var tbody = dojo.byId("todo-list-container");
            
            if (!tbody) {
                console.error("Todo table body not found");
                return;
            }
            
            if (_todos.length === 0) {
                _renderEmptyState();
                return;
            }
            
            var html = "";
            for (var i = 0; i < _todos.length; i++) {
                var todo = _todos[i];
                var statusClass = _getStatusClass(todo.status);
                var priorityClass = _getPriorityClass(todo.priority);
                
                html += '<tr>';
                html += '<td>' + todo.id + '</td>';
                html += '<td class="todo-title">' + todo.title + '</td>';
                html += '<td class="todo-description">' + todo.description + '</td>';
                html += '<td><span class="priority-badge ' + priorityClass + '">' + todo.priority + '</span></td>';
                html += '<td><span class="status-badge ' + statusClass + '">' + todo.status + '</span></td>';
                html += '<td class="action-buttons">';
                html += '<button onclick="TodoController.toggleStatus(' + todo.id + ')" class="btn-toggle">Toggle</button> ';
                html += '<button onclick="TodoController.deleteTodo(' + todo.id + ')" class="btn-delete">Delete</button>';
                html += '</td>';
                html += '</tr>';
            }
            
            tbody.innerHTML = html;
        },
        
        /**
         * Export todos to JSON
         */
        exportTodos: function() {
            var json = dojo.toJson(_todos, true);
            alert("Todos exported to console");
            console.log("Exported Todos:", json);
        },
        
        /**
         * Import todos from JSON
         */
        importTodos: function() {
            var jsonInput = prompt("Paste your todos JSON:");
            if (jsonInput) {
                try {
                    var imported = dojo.fromJson(jsonInput);
                    _todos = imported;
                    TodoController.renderTodoTable();
                    alert("Todos imported successfully!");
                } catch(e) {
                    alert("Invalid JSON format");
                }
            }
        }
    };
})();

// Make functions globally accessible for onclick handlers (required for Dojo 1.4.0 compatibility)
var goBack = TodoController.goBack;
var addTodo = TodoController.addTodo;
var deleteTodo = TodoController.deleteTodo;
var toggleStatus = TodoController.toggleStatus;
var exportTodos = TodoController.exportTodos;
var importTodos = TodoController.importTodos;

// Auto-initialize on load
TodoController.init();
