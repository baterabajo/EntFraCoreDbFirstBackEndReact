
import { useEffect, useState } from 'react';

import type { GetClientResponse } from '../../interfaces/client';
import { clientService } from '../../services/clientService';

import ClientListView from './ClientListView';


const ClientList = () => {

    // Estados

    const [clients, setClients] = useState<GetClientResponse[]>([]);
    const [filter, setFilter] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [clientName, setClientName] = useState('');
    const [editingId, setEditingId] = useState<number | null>(null);


    // Consultar clientes

    const loadClients = async () => {
        try {
            const data = await clientService.getClients();
            setClients(data);
        } catch (error) {
            console.error('Error fetching clients:', error);
            setClients([]);
        }
    };


    // Carga inicial

    useEffect(() => {
        loadClients();
    }, []);


    // Buscar clientes

    const filteredClients = clients.filter((client) =>
        client.name.toLowerCase().includes(filter.toLowerCase())
    );


    // Abrir modal de creación

    const openCreateModal = () => {
        setEditingId(null);
        setClientName('');
        setShowModal(true);
    };


    // Crear cliente

    const createClient = async () => {
        if (!clientName.trim()) {
            alert('Enter client name');
            return;
        }

        try {
            await clientService.createClient({
                name: clientName
            });

            setClientName('');
            setShowModal(false);

            await loadClients();

        } catch (error) {
            console.error('Error creating client:', error);
        }
    };


    // Abrir modal de edición

    const openEditModal = async (id: number) => {
        try {
            const client = await clientService.getById(id);

            setEditingId(id);
            setClientName(client.name);
            setShowModal(true);

        } catch (error) {
            console.error('Error fetching client:', error);
        }
    };


    // Modificar cliente

    const updateClient = async () => {
        if (!clientName.trim() || editingId === null) {
            alert('Enter client name');
            return;
        }

        try {
            await clientService.updateClient({
                id: editingId,
                name: clientName
            });

            setClientName('');
            setEditingId(null);
            setShowModal(false);

            await loadClients();

        } catch (error) {
            console.error('Error updating client:', error);
        }
    };


    // Eliminar cliente

    const deleteClient = async (id: number) => {
        if (!window.confirm('¿Deseas eliminar este cliente?')) {
            return;
        }

        try {
            await clientService.deleteClient(id);
            await loadClients();

        } catch (error) {
            console.error('Error deleting client:', error);
        }
    };


    // Diseño

    return (
        <ClientListView
            filter={filter}
            setFilter={setFilter}
            showModal={showModal}
            setShowModal={setShowModal}
            clientName={clientName}
            setClientName={setClientName}
            editingId={editingId}
            filteredClients={filteredClients}
            openCreateModal={openCreateModal}
            createClient={createClient}
            openEditModal={openEditModal}
            updateClient={updateClient}
            deleteClient={deleteClient}
        />
    );

};

export default ClientList;
