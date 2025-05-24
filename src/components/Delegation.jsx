import React from 'react';
import { AlertTriangle } from 'lucide-react';

const DelegationNotice = ({ delegationCount }) => {
  if (delegationCount === 0) return null;

  return (
    <div className="bg-red-100 border border-red-400 text-red-800 px-4 py-3 rounded mb-4 flex items-center gap-2">
      <AlertTriangle className="w-5 h-5 text-red-700" />
      <span className="font-semibold">Delegation Conflicts:</span>
      <span>{delegationCount}</span>
    </div>
  );
};

export default DelegationNotice;
