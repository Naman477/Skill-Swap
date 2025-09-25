import React, { useState, useEffect } from 'react';
import { getUserSwaps, acceptSwap, rejectSwap, cancelSwap } from '../utils/api';

const SwapRequests = () => {
  const [swaps, setSwaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSwaps();
  }, []);

  const fetchSwaps = async () => {
    try {
      const response = await getUserSwaps();
      setSwaps(response.data);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to fetch swaps');
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (swapId) => {
    try {
      await acceptSwap(swapId);
      fetchSwaps(); // Refresh the list
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to accept swap');
    }
  };

  const handleReject = async (swapId) => {
    try {
      await rejectSwap(swapId);
      fetchSwaps(); // Refresh the list
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to reject swap');
    }
  };

  const handleCancel = async (swapId) => {
    try {
      await cancelSwap(swapId);
      fetchSwaps(); // Refresh the list
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to cancel swap');
    }
  };

  if (loading) {
    return <div className="container">Loading swap requests...</div>;
  }

  return (
    <div className="container">
      <h1>My Swap Requests</h1>
      {error && <div className="alert alert-error">{error}</div>}
      
      <div className="swaps-list">
        {swaps.length === 0 ? (
          <p>No swap requests found.</p>
        ) : (
          swaps.map((swap) => (
            <div key={swap._id} className="card swap-card">
              <div className="swap-header">
                <h3>Swap Request</h3>
                <span className={`status status-${swap.status}`}>
                  {swap.status.charAt(0).toUpperCase() + swap.status.slice(1)}
                </span>
              </div>
              
              <div className="swap-details">
                <p><strong>Requester:</strong> {swap.requester.name}</p>
                <p><strong>Receiver:</strong> {swap.receiver.name}</p>
                <p><strong>Their Skill:</strong> {swap.requesterSkill}</p>
                <p><strong>Your Skill:</strong> {swap.receiverSkill}</p>
                {swap.message && <p><strong>Message:</strong> {swap.message}</p>}
                <p><strong>Requested:</strong> {new Date(swap.createdAt).toLocaleDateString()}</p>
              </div>
              
              {swap.status === 'pending' && (
                <div className="swap-actions">
                  {swap.receiver._id === swap.requester._id ? (
                    // Current user is the receiver
                    <>
                      <button 
                        className="btn btn-success" 
                        onClick={() => handleAccept(swap._id)}
                      >
                        Accept
                      </button>
                      <button 
                        className="btn btn-danger" 
                        onClick={() => handleReject(swap._id)}
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    // Current user is the requester
                    <button 
                      className="btn btn-danger" 
                      onClick={() => handleCancel(swap._id)}
                    >
                      Cancel Request
                    </button>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SwapRequests;