import React, { useState, useEffect } from 'react';
import { Users, Plus, DollarSign, Mail, LogOut, User, Calculator, History, Trash2 } from 'lucide-react';

const SplitWiseApp = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [friends, setFriends] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [newFriend, setNewFriend] = useState('');
  const [newExpense, setNewExpense] = useState({
    description: '',
    amount: '',
    paidBy: '',
    splitType: 'equal',
    participants: []
  });

  // Cargar datos del localStorage al iniciar
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    const savedFriends = localStorage.getItem('friends');
    const savedExpenses = localStorage.getItem('expenses');
    
    if (savedUser) setCurrentUser(savedUser);
    if (savedFriends) setFriends(JSON.parse(savedFriends));
    if (savedExpenses) setExpenses(JSON.parse(savedExpenses));
  }, []);

  // Guardar en localStorage cuando cambien los datos
  useEffect(() => {
    if (friends.length > 0) localStorage.setItem('friends', JSON.stringify(friends));
  }, [friends]);

  useEffect(() => {
    if (expenses.length > 0) localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  const handleLogin = () => {
    if (loginForm.username.trim() && loginForm.password === '1234') {
      setCurrentUser(loginForm.username);
      localStorage.setItem('currentUser', loginForm.username);
      setLoginForm({ username: '', password: '' });
    } else {
      alert('Usuario requerido y contraseña debe ser "1234"');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  const addFriend = () => {
    if (newFriend.trim() && !friends.includes(newFriend.trim())) {
      setFriends([...friends, newFriend.trim()]);
      setNewFriend('');
      setShowAddFriend(false);
    }
  };

  const removeFriend = (friendToRemove) => {
    setFriends(friends.filter(friend => friend !== friendToRemove));
    // También remover de gastos existentes
    setExpenses(expenses.map(expense => ({
      ...expense,
      participants: expense.participants.filter(p => p !== friendToRemove)
    })));
  };

  const addExpense = () => {
    if (newExpense.description.trim() && newExpense.amount && newExpense.paidBy) {
      const expense = {
        id: Date.now(),
        description: newExpense.description,
        amount: parseFloat(newExpense.amount),
        paidBy: newExpense.paidBy,
        splitType: newExpense.splitType,
        participants: newExpense.splitType === 'equal' ? [currentUser, ...friends] : newExpense.participants,
        date: new Date().toLocaleDateString()
      };
      
      setExpenses([...expenses, expense]);
      setNewExpense({
        description: '',
        amount: '',
        paidBy: '',
        splitType: 'equal',
        participants: []
      });
      setShowAddExpense(false);
    }
  };

  const removeExpense = (expenseId) => {
    setExpenses(expenses.filter(expense => expense.id !== expenseId));
  };

  const calculateBalances = () => {
    const balances = {};
    const allPeople = [currentUser, ...friends];
    
    // Inicializar balances
    allPeople.forEach(person => {
      balances[person] = 0;
    });

    expenses.forEach(expense => {
      const { amount, paidBy, participants, splitType } = expense;
      
      if (splitType === 'equal') {
        const amountPerPerson = amount / participants.length;
        
        participants.forEach(participant => {
          if (participant === paidBy) {
            balances[participant] += amount - amountPerPerson;
          } else {
            balances[participant] -= amountPerPerson;
          }
        });
      } else {
        // Para reintegro específico, quien pagó recibe el monto completo de vuelta
        participants.forEach(participant => {
          if (participant !== paidBy) {
            balances[participant] -= amount;
            balances[paidBy] += amount;
          }
        });
      }
    });

    return balances;
  };

  const getSettlements = () => {
    const balances = calculateBalances();
    const settlements = [];
    const debtors = [];
    const creditors = [];

    Object.entries(balances).forEach(([person, balance]) => {
      if (balance > 0.01) {
        creditors.push({ person, amount: balance });
      } else if (balance < -0.01) {
        debtors.push({ person, amount: Math.abs(balance) });
      }
    });

    debtors.forEach(debtor => {
      creditors.forEach(creditor => {
        if (debtor.amount > 0 && creditor.amount > 0) {
          const transferAmount = Math.min(debtor.amount, creditor.amount);
          settlements.push({
            from: debtor.person,
            to: creditor.person,
            amount: transferAmount
          });
          debtor.amount -= transferAmount;
          creditor.amount -= transferAmount;
        }
      });
    });

    return settlements;
  };

  const sendEmailSummary = () => {
    const balances = calculateBalances();
    const settlements = getSettlements();
    
    let emailBody = "RESUMEN DE GASTOS COMPARTIDOS\n";
    emailBody += "================================\n\n";
    
    emailBody += "HISTORIAL DE GASTOS:\n";
    emailBody += "-------------------\n";
    expenses.forEach(expense => {
      emailBody += `• ${expense.description}: $${expense.amount.toFixed(2)}\n`;
      emailBody += `  Pagado por: ${expense.paidBy}\n`;
      emailBody += `  Fecha: ${expense.date}\n`;
      emailBody += `  Participantes: ${expense.participants.join(', ')}\n\n`;
    });
    
    emailBody += "BALANCES FINALES:\n";
    emailBody += "----------------\n";
    Object.entries(balances).forEach(([person, balance]) => {
      if (Math.abs(balance) > 0.01) {
        emailBody += `${person}: ${balance > 0 ? `+$${balance.toFixed(2)}` : `-$${Math.abs(balance).toFixed(2)}`}\n`;
      }
    });
    
    emailBody += "\nLIQUIDACIONES NECESARIAS:\n";
    emailBody += "------------------------\n";
    if (settlements.length === 0) {
      emailBody += "¡Todos están al día! 🎉\n";
    } else {
      settlements.forEach(settlement => {
        emailBody += `${settlement.from} debe pagar $${settlement.amount.toFixed(2)} a ${settlement.to}\n`;
      });
    }
    
    const mailtoLink = `mailto:?subject=Resumen de Gastos Compartidos&body=${encodeURIComponent(emailBody)}`;
    window.location.href = mailtoLink;
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="mx-auto w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
              <Calculator className="w-8 h-8 text-indigo-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">División de Gastos</h1>
            <p className="text-gray-600">Inicia sesión para gestionar tus gastos compartidos</p>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de Usuario</label>
              <input
                type="text"
                value={loginForm.username}
                onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Ingresa tu nombre"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
              <input
                type="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="1234"
                required
              />
            </div>
            <button
              onClick={handleLogin}
              className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition duration-200"
            >
              Iniciar Sesión
            </button>
          </div>
        </div>
      </div>
    );
  }

  const balances = calculateBalances();
  const settlements = getSettlements();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Calculator className="w-8 h-8 text-indigo-600 mr-3" />
              <h1 className="text-xl font-semibold text-gray-900">División de Gastos</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600 flex items-center">
                <User className="w-4 h-4 mr-1" />
                {currentUser}
              </span>
              <button
                onClick={handleLogout}
                className="text-gray-500 hover:text-gray-700 flex items-center"
              >
                <LogOut className="w-4 h-4 mr-1" />
                Salir
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Panel de Amigos */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Amigos ({friends.length})
              </h2>
              <button
                onClick={() => setShowAddFriend(true)}
                className="bg-indigo-600 text-white p-2 rounded-md hover:bg-indigo-700"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {showAddFriend && (
              <div className="mb-4 p-3 bg-gray-50 rounded-md">
                <input
                  type="text"
                  value={newFriend}
                  onChange={(e) => setNewFriend(e.target.value)}
                  placeholder="Nombre del amigo"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md mb-2"
                />
                <div className="flex space-x-2">
                  <button
                    onClick={addFriend}
                    className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                  >
                    Agregar
                  </button>
                  <button
                    onClick={() => {setShowAddFriend(false); setNewFriend('');}}
                    className="bg-gray-500 text-white px-3 py-1 rounded text-sm hover:bg-gray-600"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 bg-indigo-50 rounded">
                <span className="font-medium text-indigo-700">{currentUser} (tú)</span>
              </div>
              {friends.map((friend, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span>{friend}</span>
                  <button
                    onClick={() => removeFriend(friend)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Panel de Gastos */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                <DollarSign className="w-5 h-5 mr-2" />
                Gastos ({expenses.length})
              </h2>
              <button
                onClick={() => setShowAddExpense(true)}
                className="bg-green-600 text-white p-2 rounded-md hover:bg-green-700"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {showAddExpense && (
              <div className="mb-4 p-4 bg-gray-50 rounded-md space-y-3">
                <input
                  type="text"
                  value={newExpense.description}
                  onChange={(e) => setNewExpense({...newExpense, description: e.target.value})}
                  placeholder="Descripción del gasto"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
                <input
                  type="number"
                  step="0.01"
                  value={newExpense.amount}
                  onChange={(e) => setNewExpense({...newExpense, amount: e.target.value})}
                  placeholder="Monto"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
                <select
                  value={newExpense.paidBy}
                  onChange={(e) => setNewExpense({...newExpense, paidBy: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  <option value="">¿Quién pagó?</option>
                  <option value={currentUser}>{currentUser}</option>
                  {friends.map(friend => (
                    <option key={friend} value={friend}>{friend}</option>
                  ))}
                </select>
                <select
                  value={newExpense.splitType}
                  onChange={(e) => setNewExpense({...newExpense, splitType: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  <option value="equal">División equitativa</option>
                  <option value="reimbursement">Solicitar reintegro</option>
                </select>

                {newExpense.splitType === 'reimbursement' && (
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Selecciona quién debe reintegrar:</p>
                    {[currentUser, ...friends].filter(person => person !== newExpense.paidBy).map(person => (
                      <label key={person} className="flex items-center mb-1">
                        <input
                          type="checkbox"
                          checked={newExpense.participants.includes(person)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setNewExpense({
                                ...newExpense,
                                participants: [...newExpense.participants, person]
                              });
                            } else {
                              setNewExpense({
                                ...newExpense,
                                participants: newExpense.participants.filter(p => p !== person)
                              });
                            }
                          }}
                          className="mr-2"
                        />
                        {person}
                      </label>
                    ))}
                  </div>
                )}

                <div className="flex space-x-2">
                  <button
                    onClick={addExpense}
                    className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                  >
                    Agregar Gasto
                  </button>
                  <button
                    onClick={() => {
                      setShowAddExpense(false);
                      setNewExpense({
                        description: '',
                        amount: '',
                        paidBy: '',
                        splitType: 'equal',
                        participants: []
                      });
                    }}
                    className="bg-gray-500 text-white px-3 py-1 rounded text-sm hover:bg-gray-600"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {expenses.map((expense) => (
                <div key={expense.id} className="p-3 bg-gray-50 rounded-md">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-medium">{expense.description}</h3>
                    <button
                      onClick={() => removeExpense(expense.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-sm text-gray-600">
                    ${expense.amount.toFixed(2)} - Pagado por {expense.paidBy}
                  </p>
                  <p className="text-xs text-gray-500">
                    {expense.date} • {expense.splitType === 'equal' ? 'División equitativa' : 'Reintegro'}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Panel de Balances */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                <History className="w-5 h-5 mr-2" />
                Balances
              </h2>
              <button
                onClick={sendEmailSummary}
                className="bg-purple-600 text-white p-2 rounded-md hover:bg-purple-700 flex items-center"
              >
                <Mail className="w-4 h-4 mr-1" />
                Email
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-medium text-gray-700 mb-2">Estado de Cuentas:</h3>
                <div className="space-y-2">
                  {Object.entries(balances).map(([person, balance]) => (
                    <div key={person} className="flex justify-between items-center p-2 rounded">
                      <span className="font-medium">{person}</span>
                      <span className={`font-bold ${
                        balance > 0.01 ? 'text-green-600' : 
                        balance < -0.01 ? 'text-red-600' : 
                        'text-gray-600'
                      }`}>
                        {Math.abs(balance) > 0.01 ? 
                          (balance > 0 ? `+$${balance.toFixed(2)}` : `-$${Math.abs(balance).toFixed(2)}`) : 
                          '$0.00'
                        }
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-medium text-gray-700 mb-2">Liquidaciones Necesarias:</h3>
                {settlements.length === 0 ? (
                  <p className="text-green-600 font-medium">¡Todos están al día! 🎉</p>
                ) : (
                  <div className="space-y-2">
                    {settlements.map((settlement, index) => (
                      <div key={index} className="p-2 bg-yellow-50 rounded border-l-4 border-yellow-400">
                        <p className="text-sm">
                          <span className="font-medium">{settlement.from}</span> debe pagar{' '}
                          <span className="font-bold text-red-600">${settlement.amount.toFixed(2)}</span>{' '}
                          a <span className="font-medium">{settlement.to}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t">
                <p className="text-sm text-gray-500 text-center">
                  Total gastado: ${expenses.reduce((sum, exp) => sum + exp.amount, 0).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SplitWiseApp;
