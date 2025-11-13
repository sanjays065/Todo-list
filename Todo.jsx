import React, { Component } from "react";
import "./Todo.css";


class TodoInput extends Component {
    state = { text: "" };

    handleChange = (e) => {
        this.setState({ text: e.target.value });
    };

    handleSubmit = (e) => {
        e.preventDefault();
        const text = this.state.text.trim();
        if (!text) return;
        this.props.onAdd(text);
        this.setState({ text: "" });
    };

    render() {
        return (
            <form className="todo-input" onSubmit={this.handleSubmit}>
                <input
                    type="text"
                    placeholder="Add a new todo..."
                    value={this.state.text}
                    onChange={this.handleChange}
                />
                <button type="submit">Add</button>
            </form>
        );
    }
}

class TodoItem extends Component {
    state = {
        isEditing: false,
        editText: this.props.todo.text,
    };

    toggleEdit = () => {
        this.setState((s) => ({ isEditing: !s.isEditing, editText: this.props.todo.text }));
    };

    handleChange = (e) => {
        this.setState({ editText: e.target.value });
    };

    saveEdit = () => {
        const text = this.state.editText.trim();
        if (!text) return;
        this.props.onEdit(this.props.todo.id, text);
        this.setState({ isEditing: false });
    };

    render() {
        const { todo, onToggle, onDelete } = this.props;
        const { isEditing, editText } = this.state;

        return (
            <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
                <div className="left">
                    <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => onToggle(todo.id)}
                        title="Mark complete"
                    />
                </div>

                <div className="center">
                    {isEditing ? (
                        <input
                            className="edit-input"
                            value={editText}
                            onChange={this.handleChange}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") this.saveEdit();
                                if (e.key === "Escape") this.toggleEdit();
                            }}
                        />
                    ) : (
                        <span>{todo.text}</span>
                    )}
                </div>

                <div className="actions">
                    {isEditing ? (
                        <>
                            <button className="btn small" onClick={this.saveEdit}>
                                Save
                            </button>
                            <button className="btn small ghost" onClick={this.toggleEdit}>
                                Cancel
                            </button>
                        </>
                    ) : (
                        <>
                            <button className="btn small" onClick={this.toggleEdit}>
                                Edit
                            </button>
                            <button className="btn small danger" onClick={() => onDelete(todo.id)}>
                                Delete
                            </button>
                        </>
                    )}
                </div>
            </li>
        );
    }
}

class App extends Component {
    state = {
        todos: [],
        nextId: 1,
        filter: "all", 
    };

    addTodo = (text) => {
        this.setState((prev) => ({
            todos: [...prev.todos, { id: prev.nextId, text, completed: false }],
            nextId: prev.nextId + 1,
        }));
    };

    toggleTodo = (id) => {
        this.setState((prev) => ({
            todos: prev.todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
        }));
    };

    deleteTodo = (id) => {
        this.setState((prev) => ({ todos: prev.todos.filter((t) => t.id !== id) }));
    };

    editTodo = (id, text) => {
        this.setState((prev) => ({
            todos: prev.todos.map((t) => (t.id === id ? { ...t, text } : t)),
        }));
    };

    clearCompleted = () => {
        this.setState((prev) => ({ todos: prev.todos.filter((t) => !t.completed) }));
    };

    changeFilter = (filter) => {
        this.setState({ filter });
    };

    filteredTodos = () => {
        const { todos, filter } = this.state;
        if (filter === "active") return todos.filter((t) => !t.completed);
        if (filter === "completed") return todos.filter((t) => t.completed);
        return todos;
    };

    render() {
        const todosToShow = this.filteredTodos();
        const remaining = this.state.todos.filter((t) => !t.completed).length;
        const completedCount = this.state.todos.filter((t) => t.completed).length;

        return (
            <div className="app">
                <h1> My Todo List </h1>

                <TodoInput onAdd={this.addTodo} />

                <div className="controls">
                    <div className="filters">
                        <button
                            className={this.state.filter === "all" ? "active" : ""}
                            onClick={() => this.changeFilter("all")}
                        >
                            All
                        </button>
                        <button
                            className={this.state.filter === "active" ? "active" : ""}
                            onClick={() => this.changeFilter("active")}
                        >
                            Active
                        </button>
                        <button
                            className={this.state.filter === "completed" ? "active" : ""}
                            onClick={() => this.changeFilter("completed")}
                        >
                            Completed
                        </button>
                    </div>

                    <div className="meta">
                        <span>{remaining} left</span>
                        <button className="btn small" onClick={this.clearCompleted} disabled={completedCount === 0}>
                            Clear Completed
                        </button>
                    </div>
                </div>

                <ul className="todo-list">
                    {todosToShow.length ? (
                        todosToShow.map((todo) => (
                            <TodoItem
                                key={todo.id}
                                todo={todo}
                                onToggle={this.toggleTodo}
                                onDelete={this.deleteTodo}
                                onEdit={this.editTodo}
                            />
                        ))
                    ) : (
                        <li className="empty">No todos — add something!</li>
                    )}
                </ul>
            </div>
        );
    }
}

export default App;
