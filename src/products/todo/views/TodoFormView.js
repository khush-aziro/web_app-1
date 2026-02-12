define(['backbone', 'underscore', 'core/BaseView'], function(Backbone, _, BaseView) {
    'use strict';

    /**
     * Todo Form View
     * Form for creating and editing todos
     * 
     * SECURITY WARNING: No input validation or sanitization
     */
    
    var TodoFormView = BaseView.extend({
            
            el: '#todo-form-container',
            
            events: {
                'submit #todo-form': 'onSubmit',
                'click .cancel-btn': 'onCancel'
            },
            
            initialize: function(options) {
                BaseView.prototype.initialize.call(this, options);
                this.model = options.model || new todo.models.Todo();
                this.collection = options.collection;
            },
            
            // VULNERABILITY: Using innerHTML without sanitization
            render: function() {
                var model = this.model;
                var isEdit = !!model.get('id');
                
                var html = '<div class="form-container">';
                html += '<form id="todo-form" class="todo-form">';
                html += '  <h2>' + (isEdit ? 'Edit Todo' : 'Create New Todo') + '</h2>';
                
                // VULNERABILITY: No XSS protection on pre-filled values
                html += '  <div class="form-group">';
                html += '    <label for="title">Title *</label>';
                html += '    <input type="text" id="title" name="title" class="form-input" value="' + 
                        (model.get('title') || '') + '" required>';  // XSS vulnerability
                html += '  </div>';
                
                html += '  <div class="form-group">';
                html += '    <label for="description">Description</label>';
                html += '    <textarea id="description" name="description" class="form-textarea" rows="4">' + 
                        (model.get('description') || '') + '</textarea>';  // XSS vulnerability
                html += '  </div>';
                
                html += '  <div class="form-group">';
                html += '    <label for="status">Status</label>';
                html += '    <select id="status" name="status" class="form-select">';
                html += '      <option value="Pending"' + 
                        (model.get('status') === 'Pending' ? ' selected' : '') + '>Pending</option>';
                html += '      <option value="In Progress"' + 
                        (model.get('status') === 'In Progress' ? ' selected' : '') + '>In Progress</option>';
                html += '      <option value="Completed"' + 
                        (model.get('status') === 'Completed' ? ' selected' : '') + '>Completed</option>';
                html += '    </select>';
                html += '  </div>';
                
                html += '  <div class="form-group">';
                html += '    <label for="priority">Priority</label>';
                html += '    <select id="priority" name="priority" class="form-select">';
                html += '      <option value="Low"' + 
                        (model.get('priority') === 'Low' ? ' selected' : '') + '>Low</option>';
                html += '      <option value="Medium"' + 
                        (model.get('priority') === 'Medium' ? ' selected' : '') + '>Medium</option>';
                html += '      <option value="High"' + 
                        (model.get('priority') === 'High' ? ' selected' : '') + '>High</option>';
                html += '    </select>';
                html += '  </div>';
                
                html += '  <div class="form-group">';
                html += '    <label for="dueDate">Due Date</label>';
                html += '    <input type="date" id="dueDate" name="dueDate" class="form-input" value="' + 
                        (model.get('dueDate') || '') + '">';
                html += '  </div>';
                
                html += '  <div class="form-actions">';
                html += '    <button type="submit" class="btn-primary">' + 
                        (isEdit ? 'Update' : 'Create') + '</button>';
                html += '    <button type="button" class="btn-secondary cancel-btn">Cancel</button>';
                html += '  </div>';
                html += '</form>';
                html += '</div>';
                
                // VULNERABILITY: innerHTML injection
                this.$el.html(html);
                
                return this;
            },
            
            // Enhanced onSubmit with Underscore.js validation
            onSubmit: function(e) {
                e.preventDefault();
                
                // Get form values with _.escape for basic sanitization
                var formData = {
                    title: _.escape(this.$('#title').val()),
                    description: _.escape(this.$('#description').val()),
                    status: this.$('#status').val(),
                    priority: this.$('#priority').val(),
                    dueDate: this.$('#dueDate').val() || null
                };
                
                // Generate ID if new model
                if (this.model.isNew()) {
                    formData.id = new Date().getTime(); // Use timestamp as ID
                }
                
                // Use model validation (which now uses Underscore.js)
                var validationErrors = this.model.validate(formData);
                
                if (validationErrors) {
                    // Display validation errors using _.map and _.keys
                    var errorMessages = _.map(_.keys(validationErrors), function(key) {
                        return key + ': ' + validationErrors[key];
                    });
                    
                    alert('Validation failed:\n' + errorMessages.join('\n'));
                    return;
                }
                
                // Set validated data
                this.model.set(formData, {validate: true});
                
                // Check if model passed validation
                if (this.model.validationError) {
                    alert('Validation failed: ' + JSON.stringify(this.model.validationError));
                    return;
                }
                
                if (!this.collection.get(this.model.id)) {
                    this.collection.add(this.model);
                } else {
                    // Trigger change event to save
                    this.collection.trigger('change');
                }
                
                alert('Todo saved successfully!');
                
                // Reset form with new model
                this.model = new todo.models.Todo();
                this.render();
            },
            
            onCancel: function() {
                // Reset form with new model
                this.model = new todo.models.Todo();
                this.render();
            }
        });
    
    todo.views.TodoFormView = TodoFormView;
    return TodoFormView;
});
