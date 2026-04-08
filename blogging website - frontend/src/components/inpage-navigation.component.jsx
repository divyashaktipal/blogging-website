import { useState } from 'react';

const InPageNavigation = ({ tabs, defaultTab = 0 }) => {
  const [activeTab, setActiveTab] = useState(defaultTab);

  return (
    <div>
      <div className="flex gap-6 border-b border-grey mb-6 overflow-x-auto">
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={`py-4 font-medium whitespace-nowrap transition-colors ${
              activeTab === index
                ? 'text-black border-b-2 border-black'
                : 'text-dark-grey hover:text-black'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div>
        {tabs[activeTab]?.content}
      </div>
    </div>
  );
};

export default InPageNavigation;
