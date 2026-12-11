
import type { GetClientResponse } from '../../interfaces/client';
import './ClientList.css';

interface ClientListViewProps {
  filter: string;
  setFilter: (value: string) => void;

  showModal: boolean;
  setShowModal: (value: boolean) => void;

  clientName: string;
  setClientName: (value: string) => void;

  editingId: number | null;
  filteredClients: GetClientResponse[];

  openCreateModal: () => void;
  createClient: () => void;
  openEditModal: (id: number) => void;
  updateClient: () => void;
  deleteClient: (id: number) => void;
}

const ClientListView = ({
  filter,
  setFilter,
  showModal,
  setShowModal,
  clientName,
  setClientName,
  editingId,
  filteredClients,
  openCreateModal,
  createClient,
  openEditModal,
  updateClient,
  deleteClient
}: ClientListViewProps) => {

  return (
    <div>

      {/* Encabezado */}

      <div className="container-header">

        <h2>Clients List</h2>

        <button onClick={openCreateModal}>
          + New Client
        </button>

      </div>


      {/* Modal para crear y modificar */}

      {showModal && (

        <div className="modal-overlay">

          <div className="modal-content">

            <h3>
              {editingId === null
                ? 'New Client'
                : 'Edit Client'}
            </h3>

            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Client name"
            />

            <div className="actions">

              <button
                onClick={editingId === null
                  ? createClient
                  : updateClient}
              >
                Save
              </button>

              <button onClick={() => setShowModal(false)}>
                Cancel
              </button>

            </div>

          </div>

        </div>

      )}


      {/* Filtro */}

      <div className="filter-container">

        <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Search client..."
        />

      </div>


      {/* Tabla */}

      <div className="container-body">

        <div className="table-container">

          <table className="client-table">

            <thead>
              <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredClients.map((client) => (

                <tr key={client.id}>

                  <td>{client.id}</td>

                  <td>{client.name}</td>

                  <td className="actions">

                    <button onClick={() => openEditModal(client.id)}>
                      Edit
                    </button>

                    <button onClick={() => deleteClient(client.id)}>
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default ClientListView;
