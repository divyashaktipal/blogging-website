import { useState } from 'react';

const SideNavbar = ({ isOpen, onClose, links = [] }) => {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-white border-r border-grey z-40 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:hidden`}
      >
        <div className="p-6">
          <button
            onClick={onClose}
            className="text-right w-full mb-6"
          >
            <i className="fi fi-rr-cross text-2xl"></i>
          </button>

          <nav className="space-y-2">
            {links.map((link, index) => (
              <a
                key={index}
                href={link.href}
                onClick={onClose}
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-grey transition-colors"
              >
                {link.icon && <i className={`fi ${link.icon}`}></i>}
                <span>{link.label}</span>
              </a>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
};

export default SideNavbar;
