import React, { useState, useEffect } from 'react';
import { AlertCircle, Package, Plus, Edit2, Trash2, Search } from 'lucide-react';

const WarehouseInventory = () => {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [formData, setFormData] = useState({
    name: '',
    category: 'tools',
    quantity: 0,
    critical_threshold: 5
  });

  // Mock initial data - Replace with API call to your Go backend
  useEffect(() => {
    // TODO: Replace with actual API call
    // fetch('http://your-go-backend-url/api/items')
    //   .then(res => res.json())
    //   .then(data => setItems(data))
    
    const mockData = [
      { id: 1, name: 'Pala', category: 'tools', quantity: 15, critical_threshold: 5 },
      { id: 2, name: 'Pico', category: 'tools', quantity: 3, critical_threshold: 5 },
      { id: 3, name: 'Sierra de Mano', category: 'tools', quantity: 8, critical_threshold: 3 },
      { id: 4, name: 'Sacos de Cemento', category: 'materials', quantity: 50, critical_threshold: 20 },
      { id: 5, name: 'Tablones de Madera', category: 'materials', quantity: 12, critical_threshold: 15 },
    ];
    setItems(mockData);
    setFilteredItems(mockData);
  }, []);

  // Filter items based on search, category, and status
  useEffect(() => {
    let filtered = items.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Apply category filter
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(item => item.category === categoryFilter);
    }

    // Apply status filter
    if (statusFilter === 'critical') {
      filtered = filtered.filter(item => isCritical(item));
    } else if (statusFilter === 'ok') {
      filtered = filtered.filter(item => !isCritical(item));
    }

    setFilteredItems(filtered);
  }, [searchTerm, items, categoryFilter, statusFilter]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' || name === 'critical_threshold' ? Number(value) : value
    }));
  };

  const handleSubmit = async () => {
    if (!formData.name) {
      alert('Por favor ingrese un nombre de artículo');
      return;
    }
    
    if (editingItem) {
      // TODO: Replace with actual API call
      // await fetch(`http://your-go-backend-url/api/items/${editingItem.id}`, {
      //   method: 'PUT',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData)
      // })
      
      setItems(items.map(item => 
        item.id === editingItem.id ? { ...item, ...formData } : item
      ));
      setEditingItem(null);
    } else {
      // TODO: Replace with actual API call
      // const response = await fetch('http://your-go-backend-url/api/items', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData)
      // })
      // const newItem = await response.json()
      
      const newItem = { ...formData, id: Date.now() };
      setItems([...items, newItem]);
    }
    
    resetForm();
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category: item.category,
      quantity: item.quantity,
      critical_threshold: item.critical_threshold
    });
    setShowAddForm(true);
  };

  const handleDelete = (id) => {
    setDeleteConfirm(id);
  };

  const confirmDelete = () => {
    // TODO: Replace with actual API call
    // fetch(`http://your-go-backend-url/api/items/${deleteConfirm}`, {
    //   method: 'DELETE'
    // })
    
    const updatedItems = items.filter(item => item.id !== deleteConfirm);
    setItems(updatedItems);
    setDeleteConfirm(null);
  };

  const cancelDelete = () => {
    setDeleteConfirm(null);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: 'tools',
      quantity: 0,
      critical_threshold: 5
    });
    setShowAddForm(false);
    setEditingItem(null);
  };

  const isCritical = (item) => item.quantity <= item.critical_threshold;

  const getCategoryLabel = (category) => {
    return category === 'tools' ? 'Herramientas' : 'Materiales';
  };

  const criticalCount = items.filter(isCritical).length;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Delete Confirmation Modal */}
        {deleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Confirmar Eliminación</h3>
              <p className="text-gray-600 mb-6">¿Está seguro que desea eliminar este artículo? Esta acción no se puede deshacer.</p>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={cancelDelete}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmDelete}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                <Package className="text-blue-600" size={32} />
                Inventario de Bodega
              </h1>
              <p className="text-gray-600 mt-1">Gestiona tus herramientas y materiales</p>
            </div>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2 transition"
            >
              <Plus size={20} />
              Agregar Artículo
            </button>
          </div>

          {/* Critical Items Alert */}
          {criticalCount > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
              <AlertCircle className="text-red-600" size={24} />
              <div>
                <p className="text-red-800 font-semibold">
                  {criticalCount} artículo{criticalCount > 1 ? 's' : ''} en nivel crítico
                </p>
                <p className="text-red-600 text-sm">
                  Estos artículos necesitan reabastecimiento pronto. Se enviarán notificaciones por correo automáticamente.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Add/Edit Form */}
        {showAddForm && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {editingItem ? 'Editar Artículo' : 'Agregar Nuevo Artículo'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre del Artículo
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="ej., Pala"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Categoría
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="tools">Herramientas</option>
                  <option value="materials">Materiales</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cantidad
                </label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Umbral Crítico
                </label>
                <input
                  type="number"
                  name="critical_threshold"
                  value={formData.critical_threshold}
                  onChange={handleInputChange}
                  min="1"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="md:col-span-2 flex gap-3">
                <button
                  onClick={handleSubmit}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  {editingItem ? 'Actualizar Artículo' : 'Agregar Artículo'}
                </button>
                <button
                  onClick={resetForm}
                  className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Search Bar and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Buscar artículos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Todas las Categorías</option>
                <option value="tools">Herramientas</option>
                <option value="materials">Materiales</option>
              </select>
            </div>
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Todos los Estados</option>
                <option value="critical">Críticos</option>
                <option value="ok">OK</option>
              </select>
            </div>
          </div>
        </div>

        {/* Inventory Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nombre del Artículo
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Categoría
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Cantidad
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nivel Crítico
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Estado
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredItems.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                      No se encontraron artículos. ¡Agrega tu primer artículo para comenzar!
                    </td>
                  </tr>
                ) : (
                  filteredItems.map((item) => (
                    <tr key={item.id} className={isCritical(item) ? 'bg-red-50' : 'hover:bg-gray-50'}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">{item.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
                          {getCategoryLabel(item.category)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`font-semibold ${isCritical(item) ? 'text-red-600' : 'text-gray-900'}`}>
                          {item.quantity}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                        {item.critical_threshold}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {isCritical(item) ? (
                          <span className="flex items-center gap-1 text-red-600 font-semibold">
                            <AlertCircle size={16} />
                            Crítico
                          </span>
                        ) : (
                          <span className="text-green-600 font-semibold">OK</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(item)}
                            className="text-blue-600 hover:text-blue-800 transition"
                            title="Editar"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="text-red-600 hover:text-red-800 transition"
                            title="Eliminar"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <p className="text-gray-600 text-sm">Total de Artículos</p>
            <p className="text-3xl font-bold text-gray-900">{items.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <p className="text-gray-600 text-sm">Artículos Críticos</p>
            <p className="text-3xl font-bold text-red-600">{criticalCount}</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <p className="text-gray-600 text-sm">Artículos Saludables</p>
            <p className="text-3xl font-bold text-green-600">{items.length - criticalCount}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WarehouseInventory;