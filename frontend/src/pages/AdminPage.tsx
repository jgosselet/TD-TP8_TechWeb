import { useState, useEffect } from 'react';
import adminApi from '../api/adminApi';
import type { Log } from '../api/adminApi'; // Importe le type

const AdminPage = () => {
  const [logs, setLogs] = useState<Log[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const data = await adminApi.getLogs();
        setLogs(data);
      } catch (err) {
        setError('Accès refusé. Seuls les administrateurs peuvent voir cette page.');
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  if (loading) return <p>Chargement des logs...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div style={{ maxWidth: '900px', margin: '2rem auto' }}>
      <h2>Journal des Modifications</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f4f4f4' }}>
            <th style={tableCellStyle}>Date</th>
            <th style={tableCellStyle}>Utilisateur</th>
            <th style={tableCellStyle}>Action</th>
            <th style={tableCellStyle}>Héros</th>
          </tr>
        </thead>
        <tbody>
          {logs.map(log => (
            <tr key={log._id}>
              <td style={tableCellStyle}>{new Date(log.timestamp).toLocaleString('fr-FR')}</td>
              <td style={tableCellStyle}>{log.user}</td>
              <td style={tableCellStyle}>{log.action}</td>
              <td style={tableCellStyle}>{log.heroName}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const tableCellStyle: React.CSSProperties = {
  border: '1px solid #ddd',
  padding: '8px',
  textAlign: 'left',
};

export default AdminPage;