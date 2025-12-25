import React, { useState, useEffect } from 'react';

function TodoApp() {
  const [darkMode, setDarkMode] = useState(false);
  const [todos, setTodos] = useState([
    { id: 1, text: '完成项目报告', completed: false, category: '工作' },
    { id: 2, text: '购买生活用品', completed: true, category: '生活' },
    { id: 3, text: '学习React Hooks', completed: false, category: '学习' },
    { id: 4, text: '健身房锻炼', completed: false, category: '健康' },
    { id: 5, text: '阅读技术文章', completed: false, category: '学习' },
  ]);
  const [newTodo, setNewTodo] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [newCategory, setNewCategory] = useState('');

  const categories = ['全部', '工作', '生活', '学习', '健康'];

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const addTodo = () => {
    if (newTodo.trim() === '') return;
    const categoryToUse = newCategory.trim() || selectedCategory === '全部' ? '未分类' : selectedCategory;
    const newTodoItem = {
      id: Date.now(),
      text: newTodo,
      completed: false,
      category: categoryToUse,
    };
    setTodos([...todos, newTodoItem]);
    setNewTodo('');
    if (newCategory.trim()) {
      setNewCategory('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const filteredTodos = selectedCategory === '全部' 
    ? todos 
    : todos.filter(todo => todo.category === selectedCategory);

  const addCategory = () => {
    if (newCategory.trim() === '') return;
    if (!categories.includes(newCategory)) {
      categories.push(newCategory);
    }
    setNewCategory('');
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 ${darkMode ? 'dark:bg-gray-900 dark:text-gray-100' : 'bg-gray-50 text-gray-800'}`}>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">待办事项</h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`px-4 py-2 rounded-lg transition-colors ${darkMode ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-800'}`}
          >
            {darkMode ? '浅色模式' : '深色模式'}
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <div className={`rounded-xl shadow-lg p-6 ${darkMode ? 'dark:bg-gray-800' : 'bg-white'}`}>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <input
                  type="text"
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                  placeholder="添加新的待办事项..."
                  className={`flex-grow px-4 py-3 rounded-lg border ${darkMode ? 'dark:bg-gray-700 dark:border-gray-600 dark:text-white' : 'bg-white border-gray-300'}`}
                />
                <button
                  onClick={addTodo}
                  className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
                >
                  添加
                </button>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full transition-colors ${selectedCategory === category 
                      ? 'bg-blue-500 text-white' 
                      : darkMode 
                        ? 'dark:bg-gray-700 dark:hover:bg-gray-600' 
                        : 'bg-gray-100 hover:bg-gray-200'}`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {filteredTodos.map(todo => (
                  <div
                    key={todo.id}
                    className={`flex items-center justify-between p-4 rounded-lg transition-colors ${darkMode 
                      ? 'dark:bg-gray-700 dark:hover:bg-gray-600' 
                      : 'bg-gray-50 hover:bg-gray-100'}`}
                  >
                    <div className="flex items-center space-x-4">
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => toggleTodo(todo.id)}
                        className="w-5 h-5 rounded text-blue-500"
                      />
                      <div>
                        <span className={`text-lg ${todo.completed ? 'line-through text-gray-500' : ''}`}>
                          {todo.text}
                        </span>
                        <span className={`ml-3 px-2 py-1 text-xs rounded-full ${darkMode 
                          ? 'dark:bg-gray-600' 
                          : 'bg-gray-200'}`}>
                          {todo.category}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="text-red-500 hover:text-red-600 transition-colors"
                    >
                      删除
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={`rounded-xl shadow-lg p-6 ${darkMode ? 'dark:bg-gray-800' : 'bg-white'}`}>
            <h2 className="text-xl font-bold mb-4">统计</h2>
            <div className="space-y-4">
              <div className={`p-4 rounded-lg ${darkMode ? 'dark:bg-gray-700' : 'bg-gray-50'}`}>
                <p className="text-sm text-gray-500">总任务数</p>
                <p className="text-2xl font-bold">{todos.length}</p>
              </div>
              <div className={`p-4 rounded-lg ${darkMode ? 'dark:bg-gray-700' : 'bg-gray-50'}`}>
                <p className="text-sm text-gray-500">已完成</p>
                <p className="text-2xl font-bold text-green-500">
                  {todos.filter(todo => todo.completed).length}
                </p>
              </div>
              <div className={`p-4 rounded-lg ${darkMode ? 'dark:bg-gray-700' : 'bg-gray-50'}`}>
                <p className="text-sm text-gray-500">未完成</p>
                <p className="text-2xl font-bold text-orange-500">
                  {todos.filter(todo => !todo.completed).length}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-bold mb-4">添加分类</h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addCategory()}
                  placeholder="新分类名称"
                  className={`flex-grow px-4 py-2 rounded-lg border ${darkMode 
                    ? 'dark:bg-gray-700 dark:border-gray-600 dark:text-white' 
                    : 'bg-white border-gray-300'}`}
                />
                <button
                  onClick={addCategory}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  添加
                </button>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-bold mb-4">分类统计</h3>
              <div className="space-y-2">
                {categories.filter(cat => cat !== '全部').map(category => (
                  <div key={category} className="flex justify-between items-center">
                    <span>{category}</span>
                    <span className={`px-2 py-1 rounded-full text-sm ${darkMode 
                      ? 'dark:bg-gray-700' 
                      : 'bg-gray-100'}`}>
                      {todos.filter(todo => todo.category === category).length}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TodoApp;
