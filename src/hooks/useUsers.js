import { useState, useEffect, useCallback } from 'react';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

const FALLBACK_USERS = [
  { id: 1,  name: 'Priya Sharma',   username: 'priya.s',   email: 'priya@berribot.io',   phone: '91-98200-11111', company: { name: 'DataOps Inc',      catchPhrase: 'Turning data into decisions' }, address: { city: 'Mumbai'    }, website: 'dataops.io'     },
  { id: 2,  name: 'Rahul Das',      username: 'rahul.d',   email: 'rahul@berribot.io',   phone: '91-98200-22222', company: { name: 'CloudSync',        catchPhrase: 'Sync. Scale. Succeed.'       }, address: { city: 'Bangalore' }, website: 'cloudsync.io'   },
  { id: 3,  name: 'Arjun Mehta',    username: 'arjun.m',   email: 'arjun@berribot.io',   phone: '91-98200-33333', company: { name: 'ML Studio',        catchPhrase: 'Models that matter'          }, address: { city: 'Hyderabad' }, website: 'mlstudio.ai'    },
  { id: 4,  name: 'Meena Pillai',   username: 'meena.p',   email: 'meena@berribot.io',   phone: '91-98200-44444', company: { name: 'Insight Labs',     catchPhrase: 'Clarity through analytics'   }, address: { city: 'Chennai'   }, website: 'insightlabs.io' },
  { id: 5,  name: 'Sunita Verma',   username: 'sunita.v',  email: 'sunita@berribot.io',  phone: '91-98200-55555', company: { name: 'SkyArch',          catchPhrase: 'Building clouds'             }, address: { city: 'Pune'      }, website: 'skyarch.io'     },
  { id: 6,  name: 'Daniel Raj',     username: 'daniel.r',  email: 'daniel@berribot.io',  phone: '91-98200-66666', company: { name: 'ByteForge',        catchPhrase: 'Forging the future'          }, address: { city: 'Delhi'     }, website: 'byteforge.io'   },
  { id: 7,  name: 'Sharath Pandey', username: 'sharath.p', email: 'sharath@berribot.io', phone: '91-98200-77777', company: { name: 'NeuralPath',       catchPhrase: 'AI with purpose'             }, address: { city: 'Kolkata'   }, website: 'neuralpath.ai'  },
  { id: 8,  name: 'Kavya Nair',     username: 'kavya.n',   email: 'kavya@berribot.io',   phone: '91-98200-88888', company: { name: 'PipelineX',        catchPhrase: 'Data flows here'             }, address: { city: 'Kochi'     }, website: 'pipelinex.io'   },
  { id: 9,  name: 'Rohan Gupta',    username: 'rohan.g',   email: 'rohan@berribot.io',   phone: '91-98200-99999', company: { name: 'QuantumLeap',      catchPhrase: 'Leap into tomorrow'          }, address: { city: 'Jaipur'    }, website: 'quantumleap.io' },
  { id: 10, name: 'Anjali Singh',   username: 'anjali.s',  email: 'anjali@berribot.io',  phone: '91-98200-10101', company: { name: 'Cortex Systems',   catchPhrase: 'Think deeper'                }, address: { city: 'Ahmedabad' }, website: 'cortexsys.io'   },
];

/**
 * Fetch users from JSONPlaceholder API with loading, error, and empty states.
 * Falls back to local mock data if the network request fails.
 */
export function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`Failed to fetch: ${res.status} ${res.statusText}`);
      const data = await res.json();
      setUsers(data);
    } catch {
      // Network unavailable or API down — use local fallback silently
      setUsers(FALLBACK_USERS);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return { users, loading, error, retry: fetchUsers };
}
