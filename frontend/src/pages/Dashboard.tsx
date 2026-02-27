import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import type { AppDispatch, RootState } from '../store';
import { fetchConsumption, setPeriod } from '../store/slices/consumptionSlice';
import { logoutUser } from '../store/slices/authSlice';
import ConsumptionChart from '../components/ConsumptionChart';
import { IconBolt, IconLogout, IconArrowUp, IconArrowDown, IconCalendar } from '@tabler/icons-react';

const Dashboard = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);
  const { readings, isLoading, selectedPeriod } = useSelector((state: RootState) => state.consumption);
  const accountId = user?.account_id ?? user?.account;

  useEffect(() => {
    if (accountId) {
      dispatch(fetchConsumption({ accountId, days: selectedPeriod }));
    }
  }, [dispatch, user?.account_id, user?.account, selectedPeriod]);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate('/login');
  };

  const handlePeriodChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setPeriod(parseInt(e.target.value)));
  };

  // Calculate stats
  const totalConsumption = readings.reduce((acc, curr) => acc + curr.kwh, 0);
  const maxConsumption = readings.length > 0 ? Math.max(...readings.map(r => r.kwh)) : 0;
  const minConsumption = readings.length > 0 ? Math.min(...readings.map(r => r.kwh)) : 0;
  const avgConsumption = readings.length > 0 ? totalConsumption / readings.length : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <IconBolt className="text-blue-600" size={32} />
            <h1 className="text-2xl font-bold text-gray-900">Portal do Cliente</h1>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600 hidden sm:block">Olá, {user?.first_name}</span>
            <button
              onClick={handleLogout}
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <IconLogout size={16} className="mr-2" />
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          
          {/* Controls */}
          <div className="flex justify-end mb-6">
            <div className="flex items-center space-x-2">
              <label htmlFor="period-select" className="text-sm font-medium text-gray-700 flex items-center">
                <IconCalendar size={16} className="mr-1" />
                Período:
              </label>
              <select
                id="period-select"
                value={selectedPeriod}
                onChange={handlePeriodChange}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md shadow-sm bg-white"
              >
                <option value={30}>Últimos 30 dias</option>
                <option value={60}>Últimos 60 dias</option>
                <option value={90}>Últimos 90 dias</option>
              </select>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            {/* Total */}
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-blue-500 rounded-md p-3">
                    <IconBolt className="h-6 w-6 text-white" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Consumo Total
                      </dt>
                      <dd>
                        <div className="text-lg font-medium text-gray-900">
                          {totalConsumption.toFixed(2)} kWh
                        </div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            {/* Max */}
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-red-500 rounded-md p-3">
                    <IconArrowUp className="h-6 w-6 text-white" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Consumo Máximo
                      </dt>
                      <dd>
                        <div className="text-lg font-medium text-gray-900">
                          {maxConsumption.toFixed(2)} kWh
                        </div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            {/* Min */}
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-green-500 rounded-md p-3">
                    <IconArrowDown className="h-6 w-6 text-white" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Consumo Mínimo
                      </dt>
                      <dd>
                        <div className="text-lg font-medium text-gray-900">
                          {minConsumption.toFixed(2)} kWh
                        </div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

             {/* Avg */}
             <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-yellow-500 rounded-md p-3">
                    <IconBolt className="h-6 w-6 text-white" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Média Diária
                      </dt>
                      <dd>
                        <div className="text-lg font-medium text-gray-900">
                          {avgConsumption.toFixed(2)} kWh
                        </div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Chart Section */}
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                Evolução do Consumo
              </h3>
              <div className="h-96 w-full">
                {isLoading ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                  </div>
                ) : !accountId ? (
                  <div className="flex items-center justify-center h-full text-gray-600">
                    Seu usuário não está vinculado a uma conta (account). Vincule o usuário a um account no Directus para visualizar o consumo.
                  </div>
                ) : readings.length === 0 ? (
                  <div className="flex items-center justify-center h-full text-gray-600">
                    Nenhum dado de consumo encontrado para o período selecionado.
                  </div>
                ) : (
                  <ConsumptionChart data={readings} period={selectedPeriod} />
                )}
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Dashboard;
