import React, { useState } from 'react';
import { 
  FileText, 
  Users, 
  FileCheck, 
  Pen, 
  CheckSquare, 
  Archive, 
  RefreshCw, 
  BarChart, 
  Settings,
  ChevronRight,
  ChevronDown
} from 'lucide-react';

interface SidebarItemProps {
  icon: React.ReactNode;
  text: string;
  active?: boolean;
  hasSubmenu?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
}

const SidebarItem = ({ 
  icon, 
  text, 
  active = false, 
  hasSubmenu = false, 
  onClick, 
  children 
}: SidebarItemProps) => {
  const [expanded, setExpanded] = useState(false);

  const handleClick = () => {
    if (hasSubmenu) {
      setExpanded(!expanded);
    }
    if (onClick) onClick();
  };

  return (
    <div>
      <button
        className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md ${
          active 
            ? 'text-white bg-indigo-800' 
            : 'text-indigo-100 hover:text-white hover:bg-indigo-700'
        } transition duration-150 ease-in-out`}
        onClick={handleClick}
      >
        <span className="mr-3 h-5 w-5">{icon}</span>
        <span className="flex-1 text-left">{text}</span>
        {hasSubmenu && (
          <span className="ml-2">
            {expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </span>
        )}
      </button>
      {hasSubmenu && expanded && (
        <div className="pl-10 space-y-1 mt-1">
          {children}
        </div>
      )}
    </div>
  );
};

const Sidebar = () => {
  const [activeItem, setActiveItem] = useState('dashboard');

  return (
    <div className="w-64 bg-indigo-900 shadow-lg hidden md:block">
      <div className="h-16 flex items-center px-6">
        <h1 className="text-white text-lg font-bold">SecureContracts CLM</h1>
      </div>
      <div className="px-3 py-4 space-y-2">
        <SidebarItem 
          icon={<BarChart />}
          text="Dashboard"
          active={activeItem === 'dashboard'}
          onClick={() => setActiveItem('dashboard')}
        />
        
        <SidebarItem 
          icon={<Users />}
          text="Supplier Management"
          active={activeItem === 'suppliers'}
          onClick={() => setActiveItem('suppliers')}
        />
        
        <SidebarItem 
          icon={<FileText />}
          text="Contract Lifecycle"
          hasSubmenu={true}
          active={['sourcing', 'authoring', 'approval', 'repository', 'changes', 'renewals'].includes(activeItem)}
        >
          <SidebarItem 
            icon={<FileText />}
            text="Sourcing & Bids"
            active={activeItem === 'sourcing'}
            onClick={() => setActiveItem('sourcing')}
          />
          <SidebarItem 
            icon={<Pen />}
            text="Authoring & Negotiation"
            active={activeItem === 'authoring'}
            onClick={() => setActiveItem('authoring')}
          />
          <SidebarItem 
            icon={<CheckSquare />}
            text="Approval & Signatures"
            active={activeItem === 'approval'}
            onClick={() => setActiveItem('approval')}
          />
          <SidebarItem 
            icon={<Archive />}
            text="Repository & Compliance"
            active={activeItem === 'repository'}
            onClick={() => setActiveItem('repository')}
          />
          <SidebarItem 
            icon={<FileCheck />}
            text="Changes & Amendments"
            active={activeItem === 'changes'}
            onClick={() => setActiveItem('changes')}
          />
          <SidebarItem 
            icon={<RefreshCw />}
            text="Renewals & Expirations"
            active={activeItem === 'renewals'}
            onClick={() => setActiveItem('renewals')}
          />
        </SidebarItem>
        
        <SidebarItem 
          icon={<Settings />}
          text="Settings"
          active={activeItem === 'settings'}
          onClick={() => setActiveItem('settings')}
        />
      </div>
    </div>
  );
};

export default Sidebar;